import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_EN: TocGroup[] = [
  {
    id: 'basics',
    title: 'Basic concepts',
    items: [
      { id: 'intro', label: 'Introduction', route: '/guide/intro', anchorId: 'intro', keywords: 'introduction merit initiative' },
      { id: 'sexual-health', label: 'What is sexual health?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'sexual health WHO' },
      { id: 'sti-std', label: 'Infection or disease?', tag: 'STI/STD', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'infection disease STI STD difference' },
      { id: 'conscription-exemption', label: 'Compulsory conscription for people living with HIV', route: '/guide/conscription-exemption', anchorId: 'conscription-exemption', keywords: 'conscription exemption military Egypt people living with HIV higher committee Kobri El-Qobba medically unfit' },
    ],
  },
  {
    id: 'viral',
    title: 'Viral infections',
    items: [
      { id: 'hiv', label: 'HIV', tag: 'HIV', route: '/guide/hiv', anchorId: 'hiv', keywords: 'HIV AIDS CD4 PrEP PEP window U=U' },
      { id: 'living-with-hiv-uu', label: 'After infection and U=U', route: '/guide/living-with-hiv-uu', anchorId: 'living-with-hiv-uu', keywords: 'viral load copies u=u undetectable' },
      { id: 'hav', label: 'Hepatitis A', tag: 'HAV', route: '/guide/hav', anchorId: 'hav', keywords: 'HAV liver faecal-oral vaccine' },
      { id: 'hbv', label: 'Hepatitis B', tag: 'HBV', route: '/guide/hbv', anchorId: 'hbv', keywords: 'HBV jaundice vaccine HBsAg' },
      { id: 'hcv', label: 'Hepatitis C', tag: 'HCV', route: '/guide/hcv', anchorId: 'hcv', keywords: 'HCV blood Anti-HCV RNA' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox blisters rash vaccine' },
      { id: 'hpv', label: 'HPV', tag: 'HPV', route: '/guide/hpv', anchorId: 'hpv', keywords: 'HPV warts Gardasil cervix' },
      { id: 'herpes', label: 'Herpes simplex', tag: 'HSV', route: '/guide/herpes', anchorId: 'herpes', keywords: 'HSV herpes blisters ulcers PCR' },
      { id: 'genital-herpes', label: 'Genital herpes', tag: 'HSV', route: '/guide/genital-herpes', anchorId: 'genital-herpes', keywords: 'HSV genital herpes blisters ulcers PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Bacterial infections',
    items: [
      { id: 'syphilis', label: 'Syphilis', tag: 'Syphilis', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'syphilis painless ulcer RPR VDRL' },
      { id: 'chlamydia', label: 'Chlamydia', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'chlamydia discharge burning urine NAAT' },
      { id: 'gonorrhea', label: 'Gonorrhoea', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonorrhoea discharge burning urine NAAT' },
      { id: 'mgen', label: 'Genital mycoplasma', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'mycoplasma discharge resistance' },
      { id: 'chancroid', label: 'Chancroid', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'chancroid painful ulcer glands' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV chlamydia rectum glands' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Parasitic, skin and look-alike conditions',
    items: [
      { id: 'trich', label: 'Trichomoniasis', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parasite discharge itching' },
      { id: 'other', label: 'Pubic lice, scabies and molluscum', route: '/guide/other', anchorId: 'other', keywords: 'pubic lice scabies molluscum' },
      { id: 'lookalikes', label: 'Conditions resembling infections', tag: 'BV/UTI', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'BV yeast UTI urinary' },
      { id: 'anal-fissure-hemorrhoids', label: 'Anal fissure and haemorrhoids', route: '/guide/anal-fissure-hemorrhoids', anchorId: 'anal-fissure-hemorrhoids', keywords: 'anal fissure hemorrhoids piles rectal bleeding' },
      { id: 'hormones-transgender', label: 'Hormones and transgender health', route: '/guide/hormones-transgender', anchorId: 'hormones-transgender', keywords: 'hormones transgender estrogen testosterone' },
    ],
  },
  {
    id: 'transmission',
    title: 'Routes of transmission and prevention',
    items: [
      { id: 'oral', label: 'Oral sex', tag: 'Oral', route: '/guide/oral', anchorId: 'oral', keywords: 'oral sex mouth transmission throat infection' },
    ],
  },
  {
    id: 'help',
    title: 'Testing, prevention and help',
    items: [
      { id: 'testing', label: 'When should you test?', route: '/testing', isPage: true, keywords: 'test window NAT NAAT rapid home' },
      { id: 'prevention', label: 'Prevention and vaccines', route: '/prevention', isPage: true, keywords: 'prevention condom vaccine PrEP PEP U=U' },
      { id: 'urgent', label: 'When should I get help?', route: '/urgent', isPage: true, keywords: 'urgent 72 hours assault testicular pain' },
      { id: 'services', label: 'Our services', route: '/services', isPage: true, keywords: 'services PEP PrEP condoms lubricant testing consultation doctor lab discount' },
      { id: 'contact', label: 'Contact us', route: '/contact', isPage: true, keywords: 'whatsapp call free consultation X' },
      { id: 'privacy', label: 'Privacy policy', route: '/privacy', isPage: true, keywords: 'privacy confidentiality data' },
      { id: 'news', label: 'News', route: '/news', isPage: true, keywords: 'news updates HIV lenacapavir injection' },
      { id: 'sources', label: 'Medical references', route: '/sources', isPage: true, keywords: 'WHO CDC aidsmap references' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_EN = [
  { id: 'intro', label: 'Intro' },
  { id: 'conscription-exemption', label: 'Conscription' },
  { id: 'hiv', label: 'HIV' },
  { id: 'living-with-hiv-uu', label: 'After infection & U=U' },
  { id: 'hav', label: 'Hep A' },
  { id: 'hbv', label: 'Hep B' },
  { id: 'hcv', label: 'Hep C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Syphilis' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'Herpes' },
  { id: 'genital-herpes', label: 'Genital herpes' },
  { id: 'chlamydia', label: 'Chlamydia' },
  { id: 'gonorrhea', label: 'Gonorrhoea' },
  { id: 'mgen', label: 'Mycoplasma' },
  { id: 'chancroid', label: 'Chancroid' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Other skin' },
  { id: 'lookalikes', label: 'Look-alikes' },
  { id: 'anal-fissure-hemorrhoids', label: 'Fissure & piles' },
  { id: 'hormones-transgender', label: 'Hormones' },
];
