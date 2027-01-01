import policy from './pendingTranslations.json';
import { en } from './strings/en';

/** Temporary English fallback for the owner's explicitly deferred booking labels only. */
export function deferredEnglishFallback(lang:string,key:string):string|undefined{
  return policy.locales.includes(lang) && policy.keys.includes(key) ? en[key] : undefined;
}
