
import {describe,it,expect} from 'vitest';
import {askSiteAssistant, type AssistantDoc} from './siteAssistant';
const docs:AssistantDoc[]=[{id:'testing',title:'HIV testing تحليل',route:'/prevention#testing',passages:[{text:'HIV testing is available. تحليل HIV'}]}];
describe('conversation regressions',()=>{
 it.each(['how are you?','how r u','عامل ايه','عاملة إيه يا ميريت؟','إزيك','3amel eh','ازيييك'])('greets %s without unrelated articles',q=>{
   const a=askSiteAssistant(docs,q);expect(a.greeting).toBe(true);expect(a.hits).toEqual([]);
 });
 it('does not read HIV as hi',()=>expect(askSiteAssistant(docs,'HIV').greeting).not.toBe(true));
 it('keeps the question after a greeting',()=>{
   expect(askSiteAssistant(docs,'how are you, HIV testing').hits[0]?.doc.id).toBe('testing');
 });
 it('does not invent suggestions for unrelated questions',()=>{
   const a=askSiteAssistant(docs,'quantum banana zzz');expect(a.confident).toBe(false);expect(a.clarifying).toEqual([]);
 });
});
