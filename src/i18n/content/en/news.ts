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
      'The levers we have in Egypt are testing, prevention, and tackling stigma and late diagnosis. Merit, with you everywhere, offers free, confidential HIV testing, PrEP and PEP, and you do not need to explain yourself to ask for help.',
    related: [
      { label: 'HIV testing', to: '/testing' },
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
      'The same lesson applies in Egypt: test after a possible exposure, keeping testing timing in mind, rather than waiting for symptoms. Merit, with you everywhere, offers free, confidential HIV testing, whatever the result and without judgment.',
    related: [{ label: 'HIV testing', to: '/testing' }],
  },
  {
    "slug": "europe-bacterial-stis-record",
    "date": "2026-05-21",
    "source": "ECDC",
    "sourceUrl": "https://www.ecdc.europa.eu/en/news-events/bacterial-stis-reach-record-highs-europe-congenital-syphilis-cases-nearly-double",
    "tag": "Syphilis",
    "title": "Bacterial STIs hit record highs in Europe as congenital syphilis nearly doubles",
    "summary": "ECDC 2024 data recorded 106,331 gonorrhoea, 45,577 syphilis and 213,443 chlamydia cases, while congenital syphilis rose from 78 to 140 cases in one year.",
    "body": [
      "ECDC reported record gonorrhoea and syphilis levels in Europe in 2024, with chlamydia still the most reported infection. Gonorrhoea has risen more than fourfold since 2015 and syphilis more than doubled.",
      "Most concerning, congenital syphilis — a baby infected during pregnancy — nearly doubled in one year in reporting countries. Syphilis is preventable and curable, but rises when pregnancy screening and regular adult testing are delayed or hard to access."
    ],
    "bullets": [
      "Gonorrhoea 106,331, syphilis 45,577, chlamydia 213,443 cases in Europe in 2024.",
      "Congenital syphilis rose from 78 to 140 cases in one year.",
      "Pregnancy screening and partner treatment prevent newborn infections."
    ],
    "egyptBox": "The lesson for Egypt: syphilis testing in pregnancy and regular testing without symptoms protect mother, baby and partners. Merit offers HIV and syphilis testing daily, confidentially.",
    "related": [
      {
        "label": "Syphilis",
        "to": "/guide/syphilis"
      },
      {
        "label": "When should you test?",
        "to": "/testing"
      }
    ]
  },
  {
    "slug": "americas-syphilis-rising",
    "date": "2026-12-04",
    "source": "PAHO/WHO",
    "sourceUrl": "https://www.paho.org/en/news/4-12-2026-new-syphilis-infections-continue-rise-americas-reaching-36-million-2025-according",
    "tag": "Syphilis",
    "title": "Syphilis keeps rising in the Americas: 3.6 million new infections in 2025",
    "summary": "PAHO/WHO estimates 3.6 million people aged 15–49 acquired syphilis in the Americas in 2025, up 21% from 2022.",
    "body": [
      "PAHO warned new syphilis infections reached 3.6 million in 2025. About one in five pregnant women missed services to prevent congenital syphilis, with over 61,000 estimated congenital cases.",
      "Syphilis can pass without clear symptoms or with a painless sore, yet spreads to partners and babies. Testing, early treatment and partner treatment break the chain."
    ],
    "bullets": [
      "An estimated 3.6 million new infections in 2025.",
      "Over 61,000 estimated congenital syphilis cases.",
      "Testing without symptoms matters because syphilis can be silent."
    ],
    "egyptBox": "In Egypt, do not wait for symptoms: syphilis testing is simple and available at Merit daily with HIV testing, and early treatment protects you and your partners.",
    "related": [
      {
        "label": "Syphilis",
        "to": "/guide/syphilis"
      }
    ]
  },
  {
    "slug": "us-stis-fall-congenital-syphilis-rises",
    "date": "2025-09-24",
    "source": "CDC",
    "sourceUrl": "https://www.cdc.gov/nchhstp/director-letters/release-2024-sti-data.html",
    "tag": "Testing",
    "title": "US STIs fall for a third year, but newborn syphilis rises for a 12th year",
    "summary": "CDC provisional 2024 data: over 2.2 million chlamydia, gonorrhoea and syphilis cases, down 9%, but nearly 4,000 congenital syphilis cases, rising for a 12th straight year.",
    "body": [
      "Declines covered chlamydia, gonorrhoea and primary/secondary syphilis, showing prevention, testing and treatment work. But totals remain higher than a decade ago.",
      "Newborn syphilis kept rising, meaning gaps in screening and treating pregnant women persist even as adult numbers improve."
    ],
    "bullets": [
      "Overall 9% decline in 2024.",
      "Primary/secondary syphilis fell 22%.",
      "Nearly 4,000 congenital cases and still rising."
    ],
    "egyptBox": "Progress is possible, but screening pregnant women and partners must stay a priority in Egypt to avoid a congenital syphilis gap.",
    "related": [
      {
        "label": "Syphilis",
        "to": "/guide/syphilis"
      },
      {
        "label": "When should you test?",
        "to": "/testing"
      }
    ]
  },
  {
    "slug": "drug-resistant-gonorrhoea-who",
    "date": "2025-11-19",
    "source": "WHO",
    "sourceUrl": "https://www.who.int/news/item/19-11-2025-more-countries-report-rising-levels-of-drug-resistant-gonorrhoea--warns-who",
    "tag": "Gonorrhoea",
    "title": "WHO warns drug-resistant gonorrhoea is rising sharply",
    "summary": "Between 2022 and 2024 gonorrhoea resistance rose from 0.8% to 5% for ceftriaxone and 1.7% to 11% for cefixime in global surveillance countries.",
    "body": [
      "WHO said more countries are reporting drug-resistant gonorrhoea, threatening treatment of an already common infection. These are EGASP surveillance-country figures, not Egyptian rates, but the global trend is worrying.",
      "Misusing antibiotics or self-medicating without testing drives resistance and can mask infection without curing it. Testing, prescribed treatment, retesting and partner treatment are essential."
    ],
    "bullets": [
      "Ceftriaxone resistance: 0.8% to 5%.",
      "Cefixime resistance: 1.7% to 11%.",
      "Do not self-take antibiotics for sexual symptoms."
    ],
    "egyptBox": "In Egypt, with discharge or burning, test first and do not reuse an old antibiotic. Merit can guide you to suitable testing and treatment.",
    "related": [
      {
        "label": "Gonorrhoea",
        "to": "/guide/gonorrhea"
      }
    ]
  },
  {
    "slug": "new-oral-gonorrhoea-antibiotics-fda",
    "date": "2025-12-12",
    "source": "US FDA",
    "sourceUrl": "https://www.fda.gov/news-events/press-announcements/fda-approves-two-oral-therapies-treat-gonorrhea",
    "tag": "Gonorrhoea",
    "title": "First new oral gonorrhoea antibiotics in decades approved in the US",
    "summary": "The US FDA approved zoliflodacin and gepotidacin for uncomplicated urogenital gonorrhoea, with trial cure rates around 91–93%.",
    "body": [
      "The approvals are the first major new oral options against gonorrhoea in decades, as resistance to older drugs rises. Trials covered uncomplicated urogenital gonorrhoea, not every infection site or complication.",
      "These are US approvals, with no evidence in the source of registration or availability in Egypt. Doctor-prescribed current treatment remains the basis until alternatives are locally available."
    ],
    "bullets": [
      "Cure around 91% with zoliflodacin and 93% with gepotidacin in trials.",
      "For uncomplicated urogenital gonorrhoea only.",
      "Not yet available in Egypt as far as we know."
    ],
    "egyptBox": "A hopeful story against resistance, but do not buy medicines online. If you suspect gonorrhoea, test and use prescribed treatment available in Egypt.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "Gonorrhoea",
        "to": "/guide/gonorrhea"
      }
    ]
  },
  {
    "slug": "england-gonorrhoea-vaccine-programme",
    "date": "2025-08-04",
    "source": "UK Government / NHS",
    "sourceUrl": "https://www.gov.uk/government/news/nhs-begins-rollout-of-world-first-gonorrhoea-vaccine-programme",
    "tag": "Gonorrhoea",
    "title": "England launches the world's first gonorrhoea vaccination programme",
    "summary": "England began offering the meningococcal B vaccine (4CMenB) free in sexual-health clinics to those at highest risk, as it gives partial protection against gonorrhoea.",
    "body": [
      "The programme is a world first targeting those at highest gonorrhoea risk, after England recorded 85,000 cases in 2023. It could avert up to 100,000 cases over a decade.",
      "The vaccine is not complete protection and not a substitute for condoms and testing; real-world results will be followed over time. There is no gonorrhoea vaccination programme in Egypt as far as we know."
    ],
    "bullets": [
      "World-first programme.",
      "85,000 gonorrhoea cases in England in 2023.",
      "Partial protection; condoms and testing remain essential."
    ],
    "egyptBox": "Until a similar programme exists in Egypt, prevention here is condoms, regular testing and partner treatment.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "Gonorrhoea",
        "to": "/guide/gonorrhea"
      },
      {
        "label": "Prevention",
        "to": "/prevention"
      }
    ]
  },
  {
    "slug": "hpv-vaccine-162-countries-egypt",
    "date": "2026-07-15",
    "source": "WHO/UNICEF",
    "sourceUrl": "https://cdn.who.int/media/docs/default-source/immunization/wuenic/notes_who_unicef_hpv_estimates_2026.pdf",
    "tag": "HPV",
    "title": "HPV vaccination reaches 162 countries as single-dose spreads; Egypt has not introduced it nationally",
    "summary": "WHO/UNICEF estimates: 162 countries had introduced HPV vaccine for girls nationally by end-2025, 93 with a single-dose schedule, and Egypt is among those that had not.",
    "body": [
      "New introductions in 2025 included Oman, Tunisia, Pakistan, China and Ghana, and 87 countries also include boys. Single-dose schedules make programmes simpler and cheaper.",
      "HPV vaccine prevents cervical and other HPV-related cancers and warts, protecting against future infection rather than treating existing infection. Its absence from Egypt's national schedule is an important prevention gap, even if privately available in places."
    ],
    "bullets": [
      "162 countries introduced nationally.",
      "93 countries use single-dose.",
      "Egypt had not introduced it nationally by end-2025."
    ],
    "egyptBox": "Ask about available HPV vaccine locations and cost before going, and note protection builds over time, at least 3 months after starting and completing doses per schedule.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "HPV",
        "to": "/guide/hpv"
      },
      {
        "label": "Prevention",
        "to": "/prevention"
      }
    ]
  },
  {
    "slug": "chlamydia-mrna-vaccine-trial",
    "date": "2025-03-26",
    "source": "Sanofi",
    "sourceUrl": "https://www.sanofi.com/en/media-room/press-releases/2025/2025-03-26-06-00-00-3049326",
    "tag": "Chlamydia",
    "title": "mRNA chlamydia vaccine enters human trials",
    "summary": "An experimental chlamydia vaccine received FDA Fast Track designation, with a phase 1/2 study in adults aged 18–29 starting.",
    "body": [
      "Chlamydia often has no symptoms, but can cause infertility and pregnancy complications if untreated. The candidate aims to protect against both first infection and reinfection.",
      "No chlamydia vaccine is licensed anywhere yet; early trials measure safety and immune response before efficacy. Testing, treatment and partner treatment remain the basis."
    ],
    "bullets": [
      "US Fast Track designation.",
      "Early trials in ages 18–29.",
      "No licensed vaccine yet."
    ],
    "egyptBox": "Until a vaccine exists, test even without symptoms after exposure, because chlamydia is usually silent.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "Chlamydia",
        "to": "/guide/chlamydia"
      }
    ]
  },
  {
    "slug": "mpox-emergency-lifted-clade-ib",
    "date": "2025-09-05",
    "source": "WHO",
    "sourceUrl": "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing---5-september-2025",
    "tag": "Mpox",
    "title": "Mpox international emergency lifted, but clade Ib transmission continues",
    "summary": "WHO ended the mpox international emergency after sustained declines, warning that ending the emergency does not mean the threat is over.",
    "body": [
      "The emergency was declared in August 2024 over clade Ib spread from DR Congo. Declines in African countries allowed it to end, but recommendations and emergency listing of vaccines and diagnostics were extended another year.",
      "Mpox can spread through close skin and sore contact, including during sex. New painful sores or spots deserve testing and avoiding contact with others until assessed."
    ],
    "bullets": [
      "International emergency ended September 2025.",
      "Threat not over; surveillance continues.",
      "New sores deserve testing and avoiding contact."
    ],
    "egyptBox": "In Egypt, do not dismiss new skin sores after travel or close contact; seek confidential medical assessment.",
    "related": [
      {
        "label": "Mpox",
        "to": "/guide/mpox"
      }
    ]
  },
  {
    "slug": "mpox-vaccines-who-listing",
    "date": "2024-11-19",
    "source": "WHO",
    "sourceUrl": "https://www.who.int/news/item/19-11-2024-who-adds-lc16m8-mpox-vaccine-to-emergency-use-listing",
    "tag": "Mpox",
    "title": "First mpox vaccines receive WHO listing",
    "summary": "MVA-BN received WHO prequalification and LC16m8 emergency use listing; two MVA-BN doses were associated with about 82% lower mpox risk.",
    "body": [
      "WHO listing helps low- and middle-income countries buy vaccines assessed for quality, safety and efficacy. Vaccination targets those at higher risk, not everyone.",
      "Global listing does not mean an Egypt vaccination programme exists. Check local availability before relying on it, and keep prevention and testing for symptoms."
    ],
    "bullets": [
      "MVA-BN prequalified; LC16m8 emergency-listed.",
      "Two doses: about 82% lower risk in available studies.",
      "No general programme in Egypt as far as we know."
    ],
    "egyptBox": "With mpox exposure or symptoms, medical assessment and avoiding contact matter more than waiting for a vaccine of uncertain availability.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "Mpox",
        "to": "/guide/mpox"
      },
      {
        "label": "Prevention",
        "to": "/prevention"
      }
    ]
  },
  {
    "slug": "egypt-hepatitis-b-control",
    "date": "2025-05-01",
    "source": "WHO EMRO",
    "sourceUrl": "https://www.emro.who.int/egy/egypt-news/egypt-becomes-the-first-country-in-the-region-to-achieve-hepatitis-b-control-status.html",
    "tag": "Egypt",
    "title": "Egypt first in the region to achieve hepatitis B control status",
    "summary": "Egypt achieved hepatitis B control with prevalence under 1% in children aged 5+ and over 90% coverage for birth and third doses.",
    "body": [
      "The achievement shows the power of childhood vaccination and the birth dose to protect a generation from hepatitis B and complications such as cirrhosis and liver cancer.",
      "Adults who were not vaccinated or are unsure still need testing and vaccination when indicated, especially people living with HIV, partners of people with HBV, and health workers."
    ],
    "bullets": [
      "Prevalence under 1% in children aged 5+.",
      "Over 90% birth-dose and third-dose coverage.",
      "HBV vaccine is free at fever hospitals for people living with HIV."
    ],
    "egyptBox": "A positive Egypt story: keep children's vaccines on schedule, and if you are an unsure adult, test and ask about vaccination.",
    "related": [
      {
        "label": "Hepatitis B",
        "to": "/guide/hbv"
      },
      {
        "label": "Prevention",
        "to": "/prevention"
      }
    ]
  },
  {
    "slug": "egypt-hepatitis-c-gold-tier",
    "date": "2026-10-14",
    "source": "WHO EMRO",
    "sourceUrl": "https://www.emro.who.int/media/news/egypt-is-the-first-country-globally-to-maintain-gold-tier-status-on-the-path-to-hepatitis-c-elimination.html",
    "tag": "Egypt",
    "title": "Egypt first globally to maintain Gold Tier status on the path to hepatitis C elimination",
    "summary": "Hepatitis C prevalence in Egypt fell from around 10% to under 0.38%; the 100 Million Seha campaign screened over 60 million and treated over 4.5 million people.",
    "body": [
      "WHO validated Egypt's maintained Gold Tier after assessing 2023–2025, recognising progress on the path to elimination — not complete disappearance of the virus.",
      "Modern medicines cure most people with hepatitis C, but reinfection is possible with continued exposure to contaminated blood or unsterile equipment. Testing, completing treatment and prevention still matter."
    ],
    "bullets": [
      "Prevalence from around 10% to under 0.38%.",
      "Over 60 million screened, over 4.5 million treated.",
      "Gold Tier is a path to elimination, not total disappearance."
    ],
    "egyptBox": "If you never tested for hepatitis C or had blood/injection exposure, test — curative treatment is available in Egypt.",
    "related": [
      {
        "label": "Hepatitis C",
        "to": "/guide/hcv"
      }
    ]
  },
  {
    "slug": "hepatitis-b-functional-cure-bepirovirsen",
    "date": "2026-10-20",
    "source": "US FDA",
    "sourceUrl": "https://www.fda.gov/news-events/press-announcements/fda-approves-first-its-kind-chronic-hepatitis-b-treatment",
    "tag": "Hepatitis",
    "title": "Drug achieving functional cure for hepatitis B in some patients approved in the US",
    "summary": "Bepirovirsen achieved functional cure in 19% of selected chronic hepatitis B patients in phase 3 trials, versus 0% with placebo.",
    "body": [
      "Functional cure means HBsAg loss and viral suppression after stopping treatment, different from common hepatitis C cure. The drug is for selected patients without cirrhosis and with specific lab criteria, with warnings for serious liver reactions and low platelets.",
      "Approval is in the US with no source evidence of Egypt availability or price. Current HBV treatment and follow-up remain the basis; do not stop your treatment yourself."
    ],
    "bullets": [
      "Functional cure 19% vs 0%.",
      "Selected patients only, specialist monitoring.",
      "Not yet available in Egypt as far as we know."
    ],
    "egyptBox": "New hope for HBV patients, but treatment decisions belong with a liver doctor based on your tests.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "Hepatitis B",
        "to": "/guide/hbv"
      }
    ]
  },
  {
    "slug": "at-home-sti-test-fda",
    "date": "2025-03-28",
    "source": "US FDA",
    "sourceUrl": "https://www.fda.gov/news-events/press-announcements/fda-grants-marketing-authorization-first-home-test-chlamydia-gonorrhea-and-trichomoniasis",
    "tag": "Testing",
    "title": "First fully at-home test for chlamydia, gonorrhoea and trichomoniasis authorised in the US",
    "summary": "A home test with self-collected vaginal swab, device and app showed high accuracy for chlamydia, gonorrhoea and trichomoniasis with and without symptoms.",
    "body": [
      "Self-testing can reduce fear and stigma barriers and reach people who avoid clinics. But it is for women with a vaginal swab only, not men or throat/rectal sites.",
      "A positive result still needs treatment, partner treatment and follow-up, and a negative after recent exposure may need repeating by timing. No evidence of Egypt availability."
    ],
    "bullets": [
      "Positive accuracy about 97–100% in the study.",
      "Vaginal swab only.",
      "Not yet available in Egypt as far as we know."
    ],
    "egyptBox": "Until home testing is locally available, confidential testing at Merit and clinics is the safest route to diagnosis and treatment.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "When should you test?",
        "to": "/testing"
      },
      {
        "label": "Chlamydia",
        "to": "/guide/chlamydia"
      }
    ]
  },
  {
    "slug": "hiv-remission-stem-cell-cases",
    "date": "2025-03-14",
    "source": "amfAR / CROI",
    "sourceUrl": "https://www.amfAR.org/news/researchers-announce-two-new-probable-hiv-cure-cases/",
    "tag": "Research",
    "title": "Two new probable HIV cure cases after stem-cell transplants",
    "summary": "The Chicago and Oslo patients reached HIV remission after stem-cell transplants for blood cancers, bringing potential cases to ten.",
    "body": [
      "Transplants treated life-threatening blood cancers, usually with CCR5-resistant donors; the procedure is very risky and not an HIV treatment for people without cancer.",
      "The cases help scientists understand viral control without therapy, but effective daily HIV treatment remains the real available treatment, and undetectable means untransmittable sexually."
    ],
    "bullets": [
      "Potential cases now total ten.",
      "Transplant for blood cancer, not general HIV treatment.",
      "Do not stop HIV treatment based on cure news."
    ],
    "egyptBox": "Anyone selling an HIV cure in Egypt or elsewhere is deceiving you. Treatment and follow-up are the proven path to long health.",
    "notYetInEgypt": true,
    "related": [
      {
        "label": "HIV",
        "to": "/guide/hiv"
      },
      {
        "label": "After infection and U=U",
        "to": "/guide/living-with-hiv-uu"
      }
    ]
  },
  {
    "slug": "mgen-resistance-uk",
    "date": "2025-06-30",
    "source": "UKHSA",
    "sourceUrl": "https://www.gov.uk/government/publications/mycoplasma-genitalium-antimicrobial-resistance-surveillance-mars/mars-report-2025",
    "tag": "Resistance",
    "title": "Mycoplasma genitalium drug resistance keeps climbing",
    "summary": "UK 2025 surveillance: macrolide resistance 65.5%, fluoroquinolone 20.2% and dual resistance 18% in Mycoplasma genitalium samples.",
    "body": [
      "M. genitalium can cause persistent urethritis or cervicitis, and high resistance makes repeating antibiotics without resistance testing fail and worsen the problem. Figures are UK, not Egyptian.",
      "If symptoms return after treatment, do not repeat the same antibiotic yourself: see a doctor, test for other infections, and discuss resistance testing if available and partner treatment."
    ],
    "bullets": [
      "Macrolide resistance 65.5%.",
      "Dual resistance 18%.",
      "Persistent symptoms need assessment, not repeated antibiotics."
    ],
    "egyptBox": "In Egypt M. genitalium and resistance testing availability is limited, so medical guidance and avoiding self-treatment matter greatly.",
    "related": [
      {
        "label": "M. genitalium",
        "to": "/guide/mgen"
      }
    ]
  },
  {
    "slug": "bv-partner-treatment-trial",
    "date": "2025-03-06",
    "source": "NEJM",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/40043236/",
    "tag": "Research",
    "title": "Treating male partners nearly halves bacterial vaginosis recurrence",
    "summary": "StepUp trial: BV recurrence within 12 weeks was 35% with male partner treatment versus 63% with woman-only treatment.",
    "body": [
      "The trial in monogamous couples stopped early because woman-only treatment was clearly inferior, challenging the idea BV is only a women's issue.",
      "Results are research, not self-treatment instructions: medicines have side effects and interactions, and partner treatment decisions need medical advice for the case."
    ],
    "bullets": [
      "Recurrence 35% vs 63%.",
      "Partner treatment may matter in recurrent BV.",
      "A medical decision, not self-treatment."
    ],
    "egyptBox": "If BV keeps returning, discuss partner role, testing and prevention with a doctor instead of repeating treatment alone.",
    "related": [
      {
        "label": "Look-alike conditions",
        "to": "/guide/lookalikes"
      }
    ]
  },
];
