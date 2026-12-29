import { useEffect } from 'react';

const SELECTOR = 'main section, main div[id^="sub-"]';

/**
 * Fade each page section in as it scrolls into view (once per section).
 * The hidden state is only ever added by this hook, so content stays
 * visible when JS or IntersectionObserver is unavailable, and the whole
 * effect is skipped under prefers-reduced-motion. Only opacity/transform
 * animate, so there is no layout shift.
 */
export function useScrollReveal(pathname: string) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    const register = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.revealBound) return;
        /* Skip sections nested inside another revealing section so the
           fade does not compound. */
        const parent = el.parentElement?.closest(SELECTOR);
        if (parent && parent !== el) return;
        el.dataset.revealBound = '1';
        el.classList.add('reveal');
        observer.observe(el);
      });
    };

    register(document);

    /* Catch sections that appear later (search results, expandables). */
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) register(node.parentElement ?? document);
        });
      });
    });
    const main = document.querySelector('main');
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);
}
