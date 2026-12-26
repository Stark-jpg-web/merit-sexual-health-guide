import fs from 'node:fs';
import path from 'node:path';

const SOURCES_FILE = path.resolve(process.cwd(), 'src/data/sources.ts');
const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 15_000;
const BASE_BACKOFF_MS = 1_000;
const STRICT = process.argv.includes('--strict');

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 MeritLinkChecker/1.0',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};

const TRANSIENT_STATUSES = new Set([408, 429, 500, 502, 503, 504]);
const HEAD_FALLBACK_STATUSES = new Set([400, 403, 405, 501]);
const WAF_WARN_STATUSES = new Set([403, 429]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseSources(sourceText) {
  const entries = [];
  const blockRegex = /\{([^{}]*)\}/g;
  let match;
  while ((match = blockRegex.exec(sourceText)) !== null) {
    const block = match[1];
    const idMatch = block.match(/id:\s*['"]([^'"]+)['"]/);
    const urlMatch = block.match(/url:\s*['"](https?:\/\/[^'"]+)['"]/);
    if (urlMatch) {
      entries.push({
        id: idMatch ? idMatch[1] : 'unknown',
        url: urlMatch[1],
      });
    }
  }
  return entries;
}

function retryDelayMs(attempt, retryAfterHeader) {
  const parsed = Number.parseInt(retryAfterHeader ?? '', 10);
  if (Number.isFinite(parsed) && parsed > 0) {
    return Math.min(parsed * 1_000, 10_000);
  }
  return BASE_BACKOFF_MS * 2 ** (attempt - 1);
}

async function fetchOnce(url, method) {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    headers: HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await response.body?.cancel();
  return response;
}

async function checkUrl(url) {
  let lastError = null;
  let lastStatus = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      let response = await fetchOnce(url, 'HEAD');
      if (HEAD_FALLBACK_STATUSES.has(response.status)) {
        response = await fetchOnce(url, 'GET');
      }

      if (response.ok) {
        return { outcome: 'ok', status: response.status, attempts: attempt };
      }

      lastStatus = response.status;
      if (TRANSIENT_STATUSES.has(response.status) && attempt < MAX_ATTEMPTS) {
        await sleep(retryDelayMs(attempt, response.headers.get('retry-after')));
        continue;
      }

      if (
        WAF_WARN_STATUSES.has(response.status) ||
        TRANSIENT_STATUSES.has(response.status)
      ) {
        return {
          outcome: 'warn',
          status: response.status,
          reason: WAF_WARN_STATUSES.has(response.status)
            ? 'blocked or rate-limited'
            : 'transient server error',
          attempts: attempt,
        };
      }

      return {
        outcome: 'fail',
        status: response.status,
        reason: `HTTP ${response.status}`,
        attempts: attempt,
      };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < MAX_ATTEMPTS) {
        await sleep(retryDelayMs(attempt));
      }
    }
  }

  return {
    outcome: 'warn',
    status: lastStatus,
    reason: lastError ?? `HTTP ${lastStatus}`,
    attempts: MAX_ATTEMPTS,
  };
}

function annotate(level, message) {
  if (process.env.GITHUB_ACTIONS === 'true') {
    console.log(`::${level}::${message}`);
  }
}

async function main() {
  const sourceText = fs.readFileSync(SOURCES_FILE, 'utf8');
  const parsed = parseSources(sourceText);

  if (parsed.length === 0) {
    throw new Error(`No external URLs found in ${SOURCES_FILE}`);
  }

  const byUrl = new Map();
  for (const item of parsed) {
    const ids = byUrl.get(item.url) ?? [];
    ids.push(item.id);
    byUrl.set(item.url, ids);
  }

  let okCount = 0;
  let warnCount = 0;
  let failCount = 0;

  for (const [url, ids] of byUrl.entries()) {
    const label = ids.join(', ');
    const result = await checkUrl(url);

    if (result.outcome === 'ok') {
      okCount += 1;
      console.log(`OK   [${result.status}] ${label} — ${url}`);
    } else if (result.outcome === 'warn') {
      warnCount += 1;
      const msg = `${label} (${url}): ${result.reason} after ${result.attempts} attempt(s)`;
      console.warn(`WARN [${result.status ?? 'ERR'}] ${msg}`);
      annotate('warning', msg);
    } else {
      failCount += 1;
      const msg = `${label} (${url}): ${result.reason}`;
      console.error(`FAIL [${result.status ?? 'ERR'}] ${msg}`);
      annotate('error', msg);
    }
  }

  console.log(
    `\nChecked ${byUrl.size} unique source link(s): ${okCount} ok, ${warnCount} warned, ${failCount} failed.`,
  );

  if (failCount > 0 || (STRICT && warnCount > 0)) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
