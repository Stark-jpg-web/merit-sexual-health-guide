
import type { GuideSection, TocGroup } from '../data/types';
import { normalizeArabic } from './normalizeArabic';

type TocItem=TocGroup['items'][number];

/** Index displayed article content once per active language, including nested tables and notes. */
export function buildTocSearchIndex(groups:TocGroup[],sections:GuideSection[]):Map<TocItem,string>{
 const bySection=new Map<string,GuideSection>();
 for(const section of sections){bySection.set(section.id,section);bySection.set(section.slug,section);}
 const index=new Map<TocItem,string>();
 for(const group of groups)for(const item of group.items){
  const slug=item.route.match(/^\/guide\/([^/#?]+)/)?.[1];
  const section=(slug?bySection.get(slug):undefined) ?? bySection.get(item.anchorId ?? item.id);
  const body=section?[
   section.title,section.shortLabel,section.kicker,section.englishTag,section.summary,
   ...(section.paragraphs??[]),...(section.transmitYes??[]),...(section.transmitNo??[]),
   section.callout?.title,section.callout?.text,section.searchKeywords,...(section.symptomTags??[]),
   ...(section.testNameCopy??[]).flatMap(test=>[test.label,test.value]),
   ...(section.subsections??[]).flatMap(sub=>[
    sub.title,...(sub.paragraphs??[]),...(sub.bullets??[]),sub.note?.title,sub.note?.text,
    ...(sub.table?.headers??[]),...(sub.table?.rows.flat()??[])
   ])
  ]:[];
  index.set(item,normalizeArabic([item.label,item.tag,item.keywords,...body].filter(Boolean).join(' ')));
 }
 return index;
}

export function matchesTocSearch(index:Map<TocItem,string>,item:TocItem,query:string):boolean{
 const terms=normalizeArabic(query).split(/\s+/).filter(Boolean);
 const text=index.get(item)??'';
 return terms.every(term=>text.includes(term));
}
