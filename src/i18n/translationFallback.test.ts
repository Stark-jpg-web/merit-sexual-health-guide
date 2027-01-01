
import {describe,it,expect} from 'vitest';
import {deferredEnglishFallback} from './translationFallback';
import policy from './pendingTranslations.json';
describe('explicit pending translation fallback',()=>{
 it('supplies English for only the ten deferred booking labels in the eight approved locales',()=>{
  expect(policy.keys).toHaveLength(10);
  for(const lang of policy.locales)for(const key of policy.keys){
   expect(deferredEnglishFallback(lang,key)?.trim()).toBeTruthy();
  }
 });
 it('leaves Arabic, English, translated keys and unlisted keys on their existing path',()=>{
  for(const lang of ['ar','en','unknown'])expect(deferredEnglishFallback(lang,'booking.chooseTime')).toBeUndefined();
  expect(deferredEnglishFallback('fr','booking.age')).toBeUndefined();
  expect(deferredEnglishFallback('fr','unknown.new.key')).toBeUndefined();
 });
});
