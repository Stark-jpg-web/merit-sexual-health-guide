import type { NewsArticle } from '../../../data/news';

export const NEWS_ARTICLES_EN: NewsArticle[] = [
  {
    slug: 'lenacapavir-twice-yearly-injection',
    date: '2025-07-14',
    source: 'WHO',
    sourceUrl:
      'https://www.who.int/news/item/14-07-2025-who-recommends-injectable-lenacapavir-for-hiv-prevention',
    tag: 'Prevention',
    title: 'A twice-yearly injection joins the options for HIV prevention',
    summary:
      'The World Health Organization now recommends injectable lenacapavir, given twice a year, as an additional choice for HIV pre-exposure prophylaxis (PrEP).',
    body: [
      'In July 2025, the World Health Organization (WHO) recommended injectable lenacapavir as an additional option for HIV pre-exposure prophylaxis, known as PrEP. It is the first PrEP medicine given as an injection only twice a year, rather than as a pill taken every day.',
      'In clinical trials, the injection prevented almost all HIV infections among the people who received it. The medicine had already been approved by the United States Food and Drug Administration in June 2025, and WHO guidance also supports simpler, rapid HIV testing alongside its use.',
      'A twice-yearly option could help people for whom daily pills are difficult — for example because of stigma, privacy concerns, travel, or problems reaching a clinic or pharmacy regularly. When WHO made its recommendation, access outside clinical trials was still very limited, although rollout has since begun in parts of Africa.',
    ],
    bullets: [
      'Given as an injection twice a year, not as a daily pill.',
      'In trials, it prevented almost all HIV infections.',
      'It is an additional PrEP option, alongside existing choices.',
      'Access is still expanding and varies a great deal by country.',
    ],
    egyptBox:
      'As far as we know, lenacapavir is not registered or available in Egypt yet. Oral PrEP is the prevention option available here now, including through Merit, so please do not try to buy injections online or from unverified sellers.',
    notYetInEgypt: true,
    related: [
      { label: 'HIV prevention and PrEP', to: '/prevention' },
      { label: 'Understanding HIV', to: '/guide/hiv' },
    ],
    image: './images/news-red-ribbon.svg',
    imageAlt: 'A red ribbon, the symbol of HIV awareness and solidarity',
    imageCredit: 'Photo: Anna Shvets / Pexels',
  },
  {
    slug: 'egypt-generic-lenacapavir-40-dollars',
    date: '2026-10-07',
    source: 'Pharmaceutical Review Africa / UNAIDS',
    sourceUrl:
      'https://pharmaceuticalreviewafrica.com/2026/10/07/new-40-hiv-drug-could-transform-prevention-across-mena/',
    tag: 'Egypt',
    title: 'Generic twice-yearly PrEP at $40 a year — with an Egyptian manufacturer involved',
    summary:
      'Agreements announced in 2025 aim to supply generic lenacapavir for $40 per person per year in 120 low- and middle-income countries from 2027, and Egypt’s Eva Pharma is one of the licensed generic makers.',
    body: [
      'Generic versions of lenacapavir, the twice-yearly injection for HIV prevention, are expected to cost $40 per person per year in 120 low- and middle-income countries from 2027. That price comes from agreements announced in September 2025 involving Unitaid, the Clinton Health Access Initiative and Wits RHI with Dr Reddy’s, with a parallel arrangement involving the Gates Foundation and Hetero.',
      'Egypt is part of this story as a manufacturer. In October 2024, Eva Pharma was named as one of six companies holding a royalty-free voluntary licence from Gilead to make and sell generic lenacapavir in those 120 countries, subject to regulatory approvals.',
      'The first generic deliveries reached Zambia and Uganda in late 2026. Even so, a low price and a licence do not by themselves make a medicine available: each country still needs its own national registration and programme decisions before people can actually receive it.',
    ],
    bullets: [
      'Planned generic price: $40 per person per year from 2027.',
      'The pricing covers 120 low- and middle-income countries.',
      'Eva Pharma in Egypt is one of six licensed generic manufacturers.',
      'National registration is still required in each country.',
    ],
    egyptBox:
      'Having an Egyptian manufacturer involved is promising for future supply, but there is no confirmed registration or availability date for lenacapavir in Egypt. That will depend on approval by the Egyptian Drug Authority and on national programme decisions.',
    notYetInEgypt: true,
    related: [{ label: 'HIV prevention and PrEP', to: '/prevention' }],
  },
  {
    slug: 'cabotegravir-injectable-treatment-adolescents',
    date: '2026-07-30',
    source: 'aidsmap',
    sourceUrl:
      'https://aidsmap.com/news/long-acting-injectable-treatment-superior-daily-pills-adolescents-african-trial/',
    tag: 'Treatment',
    title: 'Long-acting injections worked better than daily pills for adolescents in an African trial',
    summary:
      'In the LATA trial, adolescents living with HIV who received injections every eight weeks were far less likely to see the virus rebound than those taking daily oral treatment.',
    body: [
      'The LATA trial followed 476 adolescents aged 12 to 19 living with HIV in Kenya, South Africa, Uganda and Zimbabwe. One group received long-acting injections of cabotegravir plus rilpivirine every eight weeks, while the other continued daily oral treatment based on dolutegravir.',
      'By week 96, the virus had rebounded in 0.9% of the injection group, compared with 6.4% of the group taking daily pills. It was the first randomised trial to compare these approaches directly in adolescents, and the results support the WHO option of long-acting treatment for people who find daily adherence difficult.',
      'Access remains the hard part. Long-acting injectable treatment is still limited in many of the places where the need is greatest, and a generic version of the rilpivirine injection is not available. Cabotegravir also exists separately as a PrEP injection given every two months in some countries.',
    ],
    bullets: [
      '476 adolescents aged 12–19 took part across four African countries.',
      'Viral rebound by week 96: 0.9% with injections versus 6.4% with daily pills.',
      'It was the first randomised comparison of its kind in adolescents.',
      'Access is still limited, especially where the need is greatest.',
    ],
    egyptBox:
      'As far as we know, long-acting injectable HIV treatment and injectable PrEP are not available in Egypt. Daily oral treatment remains the standard here, which makes adherence support — reminders, privacy, and non-judgmental follow-up — especially important.',
    notYetInEgypt: true,
    related: [{ label: 'Understanding HIV', to: '/guide/hiv' }],
  },
  {
    slug: 'egypt-new-hiv-infections-rising',
    date: '2026-12-01',
    source: 'UNAIDS',
    sourceUrl: 'https://aidsinfo.unaids.org/documents/Databook/Egypt.pdf',
    tag: 'Egypt',
    title: 'UNAIDS estimates new HIV infections in Egypt are rising',
    summary:
      'UNAIDS estimates around 6,300 new HIV infections in Egypt in 2025, up about a third since 2020 — even as new infections fall globally.',
    body: [
      'UNAIDS estimates that there were about 6,300 new HIV infections in Egypt in 2025, with a plausible range of 3,900 to 10,000. That is roughly 34% higher than the estimate of about 4,700 new infections in 2020, at a time when new infections worldwide have been falling.',
      'These figures are modelled estimates, not a count of diagnosed cases, and the wide range shows how much uncertainty surrounds them. Within the total, UNAIDS estimates around 1,200 new infections among young people aged 15 to 24.',
      'Even with that uncertainty, the direction matters. Rising estimates point to gaps in prevention, testing and early treatment — and to the stigma that still keeps many people from seeking services until they are unwell.',
    ],
    bullets: [
      'About 6,300 estimated new infections in Egypt in 2025 (range 3,900–10,000).',
      'That is about 34% more than the 2020 estimate of roughly 4,700.',
      'Around 1,200 of the estimated new infections were among people aged 15–24.',
      'These are modelled estimates with wide uncertainty, not counted cases.',
    ],
    egyptBox:
      'The levers we have in Egypt are testing, prevention, and tackling stigma and late diagnosis. Merit offers free, confidential HIV testing, PrEP and PEP in Assiut, and you do not need to explain yourself to ask for help.',
    related: [
      { label: 'HIV testing', to: '/prevention#testing' },
      { label: 'HIV prevention and PrEP', to: '/prevention' },
    ],
    image: './images/news-red-ribbon.svg',
    imageAlt: 'A red ribbon, the symbol of HIV awareness and solidarity',
    imageCredit: 'Photo: Anna Shvets / Pexels',
  },
  {
    slug: 'hiv-funding-falling',
    date: '2026-11-24',
    source: 'UNAIDS',
    sourceUrl: 'https://www.unaids.org/en/2026-world-aids-day',
    tag: 'Global',
    title: 'International funding for HIV has fallen to its lowest level in nearly two decades',
    summary:
      'UNAIDS reports that international HIV financing dropped 18% in 2025, with clinics closing and PrEP delivery falling in some countries.',
    body: [
      'International financing for the HIV response fell by 18% in 2025, to $7.3 billion — its lowest level in nearly two decades, according to UNAIDS. Total resources for HIV in low- and middle-income countries came to $17.6 billion, down from $18.9 billion in 2024.',
      'Countries themselves are carrying more of the cost: domestic financing rose by 4% to $10.4 billion, about 59% of the total. But that increase has not filled the gap left by international cuts.',
      'The effects are already visible. Clinics and service sites have closed in some places, and delivery of PrEP has dropped in some countries, even though there were still 1.2 million new HIV infections globally in 2025.',
    ],
    bullets: [
      'International HIV financing fell 18% in 2025, to $7.3 billion.',
      'Total resources in low- and middle-income countries fell to $17.6 billion.',
      'Domestic financing rose to $10.4 billion, about 59% of the total.',
      'Some clinics have closed and PrEP delivery has fallen in some countries.',
    ],
    egyptBox:
      'When funding falls, community services and prevention are usually hit first, because they are easier to cut than hospital care. That makes local, domestic and community-led services in Egypt more important, not less.',
    related: [{ label: 'Our services', to: '/services' }],
  },
  {
    slug: 'who-doxy-pep-guideline',
    date: '2026-07-14',
    source: 'WHO',
    sourceUrl: 'https://www.who.int/publications/i/item/9789240124110',
    tag: 'Prevention',
    title: 'WHO issues its first guideline on doxy-PEP for bacterial STIs',
    summary:
      'WHO now conditionally recommends that doxy-PEP may be offered to some people at higher risk of bacterial sexually transmitted infections, as part of comprehensive sexual health care.',
    body: [
      'In 2026, the World Health Organization issued its first recommendation and guideline on doxy-PEP — taking the antibiotic doxycycline after sex to reduce the risk of some bacterial sexually transmitted infections. WHO conditionally recommends that it may be offered to men who have sex with men and to transgender women, prioritising people with recent or recurrent bacterial STIs.',
      'The recommendation comes with conditions: doxy-PEP should sit within comprehensive sexual health services, with regular testing and monitoring for antimicrobial resistance. In trials it produced large reductions in syphilis and chlamydia; its effect on gonorrhoea was smaller and more variable, depending on local antibiotic resistance, so it should not be relied on to prevent gonorrhoea.',
      'Doxy-PEP does not prevent HIV or other viral infections, and it is not a substitute for condoms or testing. It should only be used with a clinician’s guidance — never as self-medication bought or shared informally.',
    ],
    bullets: [
      'Conditionally recommended for some men who have sex with men and transgender women.',
      'Priority is people with recent or recurrent bacterial STIs.',
      'Large reductions in syphilis and chlamydia; a smaller, variable effect on gonorrhoea — not to be relied on to prevent it.',
      'It does not prevent HIV or other viral infections.',
    ],
    egyptBox:
      'In Egypt, doxy-PEP is something to discuss with a clinician rather than start on your own, and monitoring for antibiotic resistance matters. Condoms and regular testing remain the core of prevention, and Merit can advise you on your options.',
    related: [{ label: 'HIV prevention and PrEP', to: '/prevention' }],
  },
  {
    slug: 'once-monthly-prep-pill-trials',
    date: '2026-07-24',
    source: 'Merck / NIH',
    sourceUrl: 'https://clinicalinfo.hiv.gov/en/drugs/alimatravir/health-professional',
    tag: 'Research',
    title: 'A once-monthly PrEP pill is now in large trials',
    summary:
      'Alimatravir, a pill taken once a month for HIV prevention, is being tested in phase 3 trials against daily PrEP — but it is not approved anywhere yet.',
    body: [
      'A pill taken just once a month could one day offer another way to prevent HIV. The medicine, alimatravir (also known as MK-8527), is now in phase 3 trials — EXPrESSIVE-10 and EXPrESSIVE-11 — where it is being compared with daily oral PrEP based on emtricitabine and tenofovir.',
      'Earlier phase 2 studies found the monthly pill was generally well tolerated. Phase 3 trials are the larger studies needed to show whether it prevents HIV as effectively as existing options before regulators can consider approving it.',
      'Alimatravir is not approved anywhere in the world at this stage. In July 2026, plans were announced to support access in low- and middle-income countries if the medicine is eventually approved.',
    ],
    bullets: [
      'Alimatravir is a PrEP pill designed to be taken once a month.',
      'Phase 3 trials are comparing it with daily oral PrEP.',
      'Phase 2 studies found it was generally well tolerated.',
      'It is not approved anywhere yet.',
    ],
    egyptBox:
      'This monthly pill is not available in Egypt or anywhere else while trials continue. For now, daily oral PrEP is the proven option available here, and Merit can talk you through whether it fits your life.',
    notYetInEgypt: true,
    related: [{ label: 'HIV prevention and PrEP', to: '/prevention' }],
  },
  {
    slug: 'hiv-vaccine-lab-progress',
    date: '2026-04-29',
    source: 'Scripps Research / Nature',
    sourceUrl: 'https://www.scripps.edu/news-events/news/20260528-wyatt-nature/',
    tag: 'Research',
    title: 'Progress in the lab towards an HIV vaccine — but no vaccine exists yet',
    summary:
      'An experimental vaccine produced broadly protective antibodies in all six monkeys tested in a 2026 study. It is an encouraging scientific step, not a vaccine people can use.',
    body: [
      'Researchers at Scripps Research reported in Nature in April 2026 that an experimental vaccine produced broadly cross-neutralising antibodies — antibodies able to act against many variants of HIV — in all six rhesus macaques tested. The vaccine targets a vulnerable spot known as the apex of the virus.',
      'Other primate studies published in 2026 have reported protection figures of around 44%, which shows both that progress is real and that it is partial. HIV is unusually good at evading the immune system, which is why vaccine research has taken decades.',
      'This candidate is not ready for testing in people, and no HIV vaccine exists today. Significant challenges also remain in manufacturing and delivering any future vaccine at scale, so headlines about a breakthrough should be read with care.',
    ],
    bullets: [
      'All six monkeys tested developed broadly cross-neutralising antibodies.',
      'Other 2026 primate studies reported protection of around 44%.',
      'The candidate is not ready for human testing.',
      'No HIV vaccine is available anywhere today.',
    ],
    egyptBox:
      'For us in Egypt, nothing changes today: prevention still means condoms, PrEP, PEP after a possible exposure, regular testing, and treatment for people living with HIV. Those tools work now, while vaccine research continues.',
    notYetInEgypt: true,
    related: [
      { label: 'HIV prevention and PrEP', to: '/prevention' },
      { label: 'Understanding HIV', to: '/guide/hiv' },
    ],
  },
  {
    slug: 'late-diagnosis-testing-early',
    date: '2026-11-30',
    source: 'ECDC / WHO Europe',
    sourceUrl: 'https://www.ecdc.europa.eu/en/publications-data/hivaids-surveillance-europe-2026',
    tag: 'Testing',
    title: 'Almost half of HIV diagnoses in Europe are late — testing early changes everything',
    summary:
      'New European surveillance data show that 47.4% of HIV diagnoses in the EU/EEA in 2025 were made late, underlining why regular, early testing matters.',
    body: [
      'Surveillance data from the European Centre for Disease Prevention and Control and WHO Europe show that 47.4% of HIV diagnoses in the European Union and European Economic Area in 2025 were late diagnoses, meaning the person’s CD4 count was already below 350. Across the wider WHO European Region, the figure was 54.2%.',
      'Late diagnosis was more common among people over 50, who may not see themselves as at risk and may not be offered a test. By the time HIV is found late, the immune system has often already been damaged, and treatment has more work to do.',
      'Testing early leads to starting treatment early, which protects a person’s health. It also protects partners: when treatment keeps the viral load undetectable, HIV cannot be passed on sexually — undetectable equals untransmittable, or U=U.',
    ],
    bullets: [
      '47.4% of EU/EEA diagnoses in 2025 were late (CD4 below 350).',
      'Across the WHO European Region, 54.2% of diagnoses were late.',
      'Late diagnosis was more common in people over 50.',
      'Early treatment protects health, and undetectable means untransmittable.',
    ],
    egyptBox:
      'The same lesson applies in Egypt: test after a possible exposure, keeping window periods in mind, rather than waiting for symptoms. Merit offers free, confidential HIV testing in Assiut, whatever the result and without judgment.',
    related: [{ label: 'HIV testing', to: '/prevention#testing' }],
  },
];
