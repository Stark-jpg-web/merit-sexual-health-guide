import type { GuideSection } from '../../../data/types';
import { uuSection } from '../../../data/sections/uu';

type Sub = NonNullable<GuideSection['subsections']>[number];

const subs: Sub[] = [
  {
    title: 'What does U=U mean?',
    paragraphs: [
      'Viral load is the amount of HIV in the blood and body fluids. Effective antiretroviral therapy (ART) lowers it to a very low level.',
      'When the viral load in blood is undetectable, HIV is usually undetectable in other body fluids too, and there is not enough of the virus to pass it on during sex.',
      '“U=U” or “Undetectable = Untransmittable” means that a person living with HIV who takes effective treatment and keeps an undetectable viral load does not pass HIV on sexually to their partner, whether through oral, vaginal or anal sex, even without a condom.',
    ],
  },
  {
    title: 'How is viral load measured, and what does a result mean?',
    paragraphs: [
      'Viral load is measured from a blood sample, taken from the arm or a finger prick. Results are given as copies per millilitre of blood (copies/ml); tests differ in how well they can measure very small numbers.',
    ],
    bullets: [
      'Under 200 copies/ml: the viral load is considered undetectable, and there is zero risk of passing HIV on sexually.',
      'An “undetected” or “below the limit of detection” result means no HIV was found or only a tiny trace was found. If the test’s limit is 200 copies/ml or lower, the sexual transmission risk is zero.',
      'Under 1000 copies/ml: the viral load is called “suppressed”, and the risk of sexual transmission is almost zero.',
      'Over 1000 copies/ml: HIV may be passed on sexually, and it is best to speak to a doctor about treatment and prevention.',
    ],
    note: {
      tone: 'info',
      text: 'Laboratories report results in different ways. If you are not sure what your result means, ask the healthcare provider who arranged the test.',
    },
  },
  {
    title: 'Temporary blips and sticking with treatment',
    paragraphs: [
      'After starting ART, viral load usually falls quickly, and most people reach an undetectable level within three to six months of taking treatment regularly.',
      'Sometimes viral load rises briefly in someone who was undetectable and then becomes undetectable again on the next test. This is called a “blip”. It is usually not a cause for concern and may be due to a problem with the test itself.',
    ],
    bullets: [
      'See your doctor if the rise continues on two tests in a row or happens alongside missed or late doses.',
      'Some people do not reach an undetectable level on their first treatment regimen, or it stops working for them. A doctor can adjust the plan, and most people who move to a second or third regimen become undetectable.',
      'Staying undetectable means taking treatment consistently, avoiding repeated missed doses, and not stopping or changing treatment except with medical advice.',
    ],
  },
  {
    title: 'Undetectable is not a cure',
    paragraphs: [
      'Having an undetectable viral load is not the same as being cured of HIV. The virus remains inside some cells in the body.',
      'If someone stops taking treatment, viral load can rise and become detectable again, bringing back the risk to their health and of passing HIV on.',
      'Regular treatment and medical follow-up therefore remain important even when someone feels well and has no symptoms.',
    ],
  },
  {
    title: 'What does U=U mean for a person living with HIV and their partner?',
    paragraphs: [
      'For a person living with HIV: if they keep an undetectable viral load, they do not need to worry about passing HIV on sexually to their partner, even without a condom. Many people say this has improved their sex life and reduced anxiety around sex.',
      'Some HIV-negative partners may need time to understand U=U or may be unsure about it. It can help to talk calmly or to speak with a trusted healthcare provider, while respecting both partners’ feelings and comfort.',
      'For an HIV-negative partner: if their partner takes treatment and is undetectable, they will not get HIV from them sexually. But if either of you has other sexual partners, HIV could still be acquired from someone else; condoms or PrEP may be useful depending on the situation.',
    ],
  },
  {
    title: 'U=U does not prevent other sexually transmitted infections',
    paragraphs: [
      'An undetectable viral load only prevents sexual transmission of HIV. It does not prevent other sexually transmitted infections such as syphilis, gonorrhoea, chlamydia, herpes and HPV; condoms help reduce the risk of these.',
      'Regular sexual health check-ups are useful for everyone, whatever their HIV status, and help find and treat infections early.',
    ],
    bullets: [
      'Having an STI can raise viral load in a person living with HIV who is not taking treatment consistently.',
      'With good adherence to treatment, an STI will not raise viral load from undetectable to detectable. Effective treatment therefore prevents sexual transmission of HIV even when another STI is present.',
    ],
  },
  {
    title: 'The evidence in brief',
    paragraphs: [
      'Large studies of many couples have shown that the sexual transmission risk from a partner with an undetectable viral load is statistically zero. Some HIV-negative partners in these studies did acquire HIV, but genetic testing showed it came from other people, not their main partner.',
    ],
    bullets: [
      'HPTN 052: treatment reduced the risk of passing HIV to a regular heterosexual partner by 96%, and no one whose viral load was under 200 copies/ml passed HIV on.',
      'PARTNER 1 and 2: no transmissions among 972 gay couples and 516 heterosexual couples where one partner was undetectable, despite tens of thousands of acts of sex without condoms.',
      'Opposites Attract: no transmissions among 343 gay male couples across 17,000 acts of condomless anal sex.',
      'WHO review (2023): across eight studies of 4,773 couples there were only two possible transmissions with a viral load under 1000 copies/ml, and in both cases the last viral load test was more than 50 days before transmission. The risk with a suppressed viral load is therefore described as almost zero.',
    ],
  },
  {
    title: 'Conceiving, pregnancy and breastfeeding',
    paragraphs: [
      'For couples trying to conceive where one partner is living with HIV and the other is HIV negative, keeping an undetectable viral load allows sex without a condom to conceive without passing HIV on sexually.',
      'During pregnancy, keeping an undetectable viral load lowers the risk of passing HIV to the baby to about one in a thousand (0.01%).',
      'Breastfeeding: an undetectable viral load greatly reduces the risk of passing HIV through breast milk, but does not remove it completely. Where clean water and sterilising equipment are available, formula feeding is the safest option according to local guidance.',
    ],
  },
  {
    title: 'Sharing needles and the law',
    paragraphs: [
      'If someone injects drugs and shares needles or equipment, taking HIV treatment and keeping an undetectable viral load greatly reduces the risk of passing HIV on, but how much it reduces it is not known precisely. Not sharing equipment and harm-reduction programmes therefore remain essential.',
      'In some countries the law may not yet reflect the science, and not disclosing HIV status or having sex without a condom can be criminalised even with an undetectable viral load. Laws differ between countries; a trusted healthcare provider or support organisation can explain the local situation.',
    ],
  },
];

export const uuSectionEn: GuideSection = {
  ...uuSection,
  kicker: 'Prevention principle',
  title: 'U=U: Undetectable = Untransmittable',
  shortLabel: 'U=U',
  summary:
    'When a person living with HIV takes effective treatment and keeps an undetectable viral load, they do not pass HIV on sexually to their partners. This is what “Undetectable = Untransmittable” (U=U) means.',
  paragraphs: [
    'U=U is not just a slogan: it is a finding supported by large scientific studies that changed how HIV transmission and prevention are understood.',
    'This section explains what viral load is, what test results mean, and what U=U does and does not do.',
  ],
  subsections: subs,
  callout: {
    tone: 'safe',
    title: 'In short',
    text: 'An undetectable viral load with consistent treatment means HIV is not passed on sexually; but it does not mean a cure and does not protect against other sexually transmitted infections. Keep taking treatment, attend follow-up and have regular check-ups.',
  },
  testNameCopy: [{ label: 'Viral load test', value: 'HIV Viral Load' }],
  searchKeywords:
    'U=U undetectable untransmittable HIV viral load ART treatment copies/ml 200 1000 blip prevention transmission',
};
