
import {describe,it,expect} from 'vitest';
import {buildTocSearchIndex,matchesTocSearch} from './tocSearch';
import type {GuideSection,TocGroup} from '../data/types';
const item={id:'entry',label:'Overview',route:'/guide/example',keywords:'topic',tag:'ABC'};
const groups:TocGroup[]=[{id:'group',title:'Basics',items:[item]}];
const base:GuideSection={id:'section',slug:'example',title:'Overview',shortLabel:'Overview',category:'basics',icon:'info',summary:'',searchKeywords:'',readingMinutes:1};
describe('guide index full-text filtering',()=>{
 it.each([
  {summary:'summaryword'},
  {paragraphs:['paragraphword']},
  {transmitYes:['transmissionword']},
  {transmitNo:['preventionword']},
  {callout:{tone:'info' as const,text:'calloutword'}},
  {testNameCopy:[{label:'testlabel',value:'testword'}]},
  {subsections:[{title:'Details',bullets:['bulletword']}]},
  {subsections:[{title:'Details',note:{tone:'note' as const,text:'noteword'}}]},
  {subsections:[{title:'Details',table:{headers:['columnword'],rows:[['tableword']]}}]},
 ])('finds terms in body field %j',fields=>{
  const section={...base,...fields};
  const index=buildTocSearchIndex(groups,[section]);
  const word=JSON.stringify(fields).match(/\w+word/)![0];
  expect(item.label).not.toContain(word);
  expect(matchesTocSearch(index,item,word)).toBe(true);
 });
 it('normalizes Arabic and searches words across body paragraphs',()=>{
  const index=buildTocSearchIndex(groups,[{...base,paragraphs:['أَلَم في البطن','متابعة بعد العلاج']}]);
  expect(matchesTocSearch(index,item,'الم متابعة')).toBe(true);
  expect(matchesTocSearch(index,item,'الم مجهول')).toBe(false);
 });
 it('retains title, tag, keyword and blank searches for entries without articles',()=>{
  const index=buildTocSearchIndex(groups,[]);
  for(const query of ['Overview','abc','topic','  '])expect(matchesTocSearch(index,item,query)).toBe(true);
  expect(matchesTocSearch(index,item,'missing')).toBe(false);
 });
 it('does not match technical metadata or another article body',()=>{
  const index=buildTocSearchIndex(groups,[{...base,sourceIds:['secret-source']},{...base,id:'other',slug:'other',summary:'unrelatedword'}]);
  expect(matchesTocSearch(index,item,'secret-source')).toBe(false);
  expect(matchesTocSearch(index,item,'unrelatedword')).toBe(false);
 });
});
