import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

type Sub = NonNullable<GuideSection['subsections']>[number];
const ar = oralSection.subsections!;
const table = (headers: string[], rows: string) => ({ headers, rows: rows.split(';').map((r) => r.split('|')) });
const subs: Partial<Sub>[] = [
  { title: 'Infections that can be passed on', bullets: [
    'Gonorrhoea: can infect the throat through oral sex with an infected person. It may cause a sore throat, but most throat infections may have no symptoms.',
    'Syphilis: spreads by contact with a syphilis sore on the mouth or genitals. A painless sore may appear on the mouth, lips or genitals.',
    'Herpes (HSV-1 / HSV-2): spreads by direct contact with infected skin or mucous membranes, even without visible sores. Oral herpes can pass to the genitals and vice versa.',
    'HPV: spreads by direct skin or mucosal contact. Some types cause warts; some high-risk types are linked to mouth and throat cancers, including the tonsils.',
    'Chlamydia: can infect the throat after oral sex. It often causes no clear symptoms and may pass from the throat to the genitals.',
    'HIV: the chance of transmission through oral sex is very low compared with anal or vaginal sex, and it is not a common route. Low does not mean impossible.',
  ] },
  { title: 'Other infections linked to oral-anal sex', paragraphs: ['Oral-anal contact (anilingus) can also pass on:'],
    table: table(['Infection', 'How it spreads'], 'Hepatitis A|Faecal contamination;Hepatitis B|Body fluids and sexual contact;Shigella|Faecal contamination;Salmonella|Faecal contamination;Giardia (parasite)|Faecal contamination;E. coli|Some strains, through faecal contamination') },
  { title: 'Does the risk differ by practice?', paragraphs: ['Not every infection is equally likely with every practice.'],
    table: table(['Practice', 'Possible infections'], 'Mouth to penis (fellatio)|Gonorrhoea, chlamydia, syphilis, herpes, HPV;Mouth to vagina (cunnilingus)|Herpes, syphilis, HPV, gonorrhoea;Mouth to anus (anilingus)|Hepatitis A and B, parasites, gut bacteria') },
  { title: 'Symptoms to watch for', paragraphs: ['Some symptoms may appear after exposure, including:'], bullets: [
    'A persistent or recurring sore throat.', 'Sores or blisters in the mouth or around the lips.', 'Unusual patches or changes in the mouth.',
    'Swollen glands in the neck.', 'Unusual genital discharge.', 'Genital sores or warts.', 'An unexplained rash.',
  ], note: { tone: 'note', title: 'Note', text: 'Having no symptoms does not rule out infection, and symptoms alone cannot diagnose any infection.' } },
  { title: 'How to lower the risk', bullets: [
    'Condoms: using one during oral sex on a penis lowers the chance of passing on many infections.',
    'Dental dam: a thin latex or silicone sheet used during oral-vaginal or oral-anal sex to reduce direct contact.',
    'Vaccines: get hepatitis B and HPV vaccines as medically recommended.',
    'Testing: get tests that match the type of exposure, including a throat swab if gonorrhoea or chlamydia is suspected.',
    'It is best to avoid oral sex while there are sores, blisters or bleeding in the mouth or genitals, until a doctor has checked.',
  ] },
  { title: 'Which tests after exposure?',
    table: table(['Infection', 'Test'], 'Gonorrhoea|Throat swab (NAAT);Chlamydia|Throat swab (NAAT);Syphilis|Blood test (RPR/VDRL with confirmation);Herpes|PCR swab of an active sore;HPV|Clinical assessment; no approved routine mouth screening;HIV|4th-generation Ag/Ab test, timed to the exposure;Hepatitis B|HBsAg, anti-HBs and anti-HBc as needed;Hepatitis A|Tests if infection is suspected'),
    note: { tone: 'info', title: 'Important', text: 'Tell the doctor what kind of exposure it was: a urine test or genital swab alone does not rule out a throat infection.' } },
  { title: 'Common myths',
    table: table(['Belief', 'Fact'], 'Oral sex does not pass on infections|False: it can pass on several;No symptoms means no infection|False;Rinsing the mouth afterwards prevents infection|No evidence shows it does;HIV passes easily through oral sex|False: the chance is very low;Condoms protect 100% against everything|False: some infections spread through uncovered skin;You cannot get gonorrhoea in the throat|False') },
  { title: 'Medical sources' },
];

export const oralSectionEn: GuideSection = {
  ...oralSection,
  kicker: 'Route of transmission',
  title: 'Oral sex and sexually transmitted infections',
  shortLabel: 'Oral sex',
  summary: 'The risk depends on the type of contact, where the infection is, sores or cuts in the mouth or genitals, and the protection used.',
  paragraphs: [
    'Oral sex means using the mouth or tongue to stimulate another person’s genitals or anus.',
    'A range of STIs can pass this way, from mouth to genitals or the reverse, even when neither person has clear symptoms.',
    'Oral sex is not risk-free, and having no symptoms does not mean there is no infection.',
  ],
  subsections: ar.map((s, i) => ({ ...subs[i], links: s.links }) as Sub),
  searchKeywords: 'oral sex fellatio cunnilingus anilingus sore throat dental dam STI HPV HIV',
};
