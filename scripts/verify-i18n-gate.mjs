
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, sep, basename } from 'node:path';
import { spawnSync } from 'node:child_process';

{
  const root=mkdtempSync(join(tmpdir(),'merit-i18n-gate-'));
  const write=(path,text)=>writeFileSync(join(root,path),text);
  const check=(strict=false)=>{
    const result=spawnSync(process.execPath,[join(root,'scripts/check-i18n.mjs'),...(strict?['--strict']:[])],{encoding:'utf8'});
    if(result.error)throw result.error;

    return result.status;
  };
  try{
   for(const dir of ['scripts','src/i18n/strings','src/i18n/content/fr','src/i18n/content/en','src/data/sections'])mkdirSync(join(root,dir),{recursive:true});
   copyFileSync(resolve('scripts/check-i18n.mjs'),join(root,'scripts/check-i18n.mjs'));
   write('src/i18n/pendingTranslations.json',JSON.stringify({locales:['fr'],keys:['booking.chooseTime']}));
   write('src/i18n/strings/en.ts','export const en = '+JSON.stringify({'booking.chooseTime':'Choose time',required:'Required'})+';');
   write('src/data/sections/one.ts','export const section = { slug: "one" };');
   write('src/i18n/content/en/guideSections.ts','export const sections = [{ slug: "one" }];');
   write('src/i18n/content/fr/guideSections.ts','export const sections = [{ slug: "one" }];');
   write('src/i18n/strings/fr.ts','export const fr = { required: "Requis" };');
   assert.equal(check(),0);
   assert.equal(check(true),1);
   write('src/i18n/strings/fr.ts','export const fr = {};');
   assert.equal(check(),1);
   write('src/i18n/strings/fr.ts','export const fr = { required: "" };');
   assert.equal(check(),1);
   write('src/i18n/strings/fr.ts','export const fr = { required: "Requis" };');
   write('src/i18n/content/fr/guideSections.ts','export const sections = [];');
   assert.equal(check(),1);
  }finally{
   if(resolve(root).startsWith(resolve(tmpdir())+sep)&&basename(root).startsWith('merit-i18n-gate-'))rmSync(root,{recursive:true,force:true});
  }
 console.log('Translation gate regression checks passed.');
}
