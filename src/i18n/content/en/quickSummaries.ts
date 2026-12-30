import type { QuickSummary } from '../../../data/quickSummaries';

export const QUICK_SUMMARIES_EN: Record<string, QuickSummary> = {
  hiv: {
    symptoms:
      'There may be no symptoms for years; weeks after infection, flu-like symptoms may appear such as fever, rash and swollen glands.',
    testing:
      'A blood test; when to test differs by test type: 10 to 33 days for PCR (NAT), 14 days for the fourth-generation rapid test, 28 days for the third generation, and 56 days for the second generation.',
    treatmentLabel: 'Prevention',
    treatment:
      'PrEP is a preventive medicine taken before a possible exposure by people who may benefit from it (and long-acting injections exist), while PEP is emergency preventive treatment started after a possible exposure within 72 hours. The difference is timing: PrEP before exposure, PEP after it.',
  },
  'living-with-hiv-uu': {
    symptoms: 'Viral load, copies of the virus in the blood, and the U=U principle.',
    testing: 'Regular viral load testing to monitor treatment.',
    treatment: 'Staying on treatment makes viral load undetectable.',
  },
  hav: {
    symptoms:
      'Fatigue, nausea, abdominal pain, fever, jaundice and dark urine; the infection is usually temporary and improves in most cases.',
    testing:
      'A blood test: IgM anti-HAV means a recent or current infection, and total anti-HAV with no IgM means immunity from a past infection or vaccination.',
    treatment:
      'There is no specific antiviral treatment; treatment is supportive (rest, fluids and nutrition), avoiding medicines that affect the liver such as paracetamol, and hospital care only for severe cases.',
    vaccine:
      'An effective vaccine exists, and vaccination is among the most important means of protection alongside hand hygiene and barriers.',
  },
  hbv: {
    symptoms:
      'Many people have no symptoms; when they appear they may include yellowing of the eyes, dark urine, fatigue, nausea and abdominal pain.',
    testing:
      'A blood test with markers such as HBsAg, anti-HBc and anti-HBs to determine the state of the infection and immunity.',
    treatment:
      'There is no specific treatment for acute infection; chronic infection is treated with oral medicines such as tenofovir or entecavir, and treatment is provided free of charge in Egypt at NCCVH centres.',
    vaccine: 'A safe and effective vaccine, and the main means of prevention.',
  },
  hcv: {
    symptoms:
      'Most people feel no symptoms for years; when they appear: fatigue, nausea, abdominal pain and yellowing of the skin and eyes.',
    testing:
      'It starts with anti-HCV antibodies, and if positive an HCV RNA test is used to show whether there is an active infection.',
    treatment:
      'Modern oral treatments cure more than 95% of cases in many settings.',
  },
  mpox: {
    symptoms:
      'A rash that starts at the point of contact and turns into blisters, with fever and swollen lymph nodes.',
    testing: 'A direct swab from a blister or the rash for laboratory testing.',
    treatment:
      'There is no antiviral proven effective; treatment is supportive for the symptoms with a specialist doctor, and severe cases are treated in hospital.',
    vaccine: 'A vaccine exists for some groups at risk.',
  },
  syphilis: {
    symptoms:
      'A usually painless ulcer at first, then a rash that may appear on the palms and soles; the latent stage may have no symptoms.',
    testing: 'Blood tests such as RPR or VDRL with a suitable confirmatory test.',
    treatment:
      'Penicillin is the main treatment, and the plan differs by stage, pregnancy and health status; a specialist doctor is preferable because of possible penicillin allergy, in which case an alternative is used.',
  },
  hpv: {
    symptoms:
      'Most infections have no symptoms; genital warts may appear, and some high-risk types may develop into cancers.',
    testing:
      'There is no single approved test for all types; cervical screening is used according to age and guidelines.',
    treatment:
      'No medicine removes the virus directly; warts are treated by freezing, cautery or topical medicines prescribed by a doctor.',
    vaccine:
      'The vaccine, such as Gardasil, protects against important types but does not treat an existing infection.',
  },
  herpes: {
    symptoms:
      'Small, painful clusters of blisters that turn into ulcers, and episodes may recur; many people have no clear symptoms.',
    testing:
      'A PCR swab taken from an active ulcer or blister is among the most important ways to confirm the diagnosis.',
    treatment:
      'Antiviral medicines such as acyclovir or valacyclovir reduce the length and frequency of episodes, but do not eliminate the virus.',
  },
  'genital-herpes': {
    symptoms:
      'Small, painful clusters of blisters on the genitals or anus that turn into ulcers, and outbreaks may recur; many people have no clear symptoms.',
    testing:
      'A PCR swab taken from an active genital blister or sore is among the most important ways to confirm the diagnosis and identify the type.',
    treatment:
      'Antiviral medicines such as acyclovir or valacyclovir during outbreaks or daily as suppressive therapy, but they do not eliminate the virus.',
  },
  chlamydia: {
    symptoms:
      'Many people have no symptoms; they may include discharge, burning when urinating and lower abdominal pain, and it may affect the rectum or throat.',
    testing:
      'A NAAT from the site of exposure; a urine test alone is not always enough.',
    treatment:
      'Antibiotics chosen by the doctor, with partners assessed and sex avoided until treatment is completed.',
  },
  gonorrhea: {
    symptoms:
      'Discharge and burning when urinating, and there may be no symptoms especially in the throat.',
    testing:
      'A NAAT from the site of exposure; a urine test alone is not always enough.',
    treatment:
      'The doctor determines it according to the latest guidelines and resistance patterns, and testing for chlamydia may also be needed.',
  },
  mgen: {
    symptoms:
      'Discharge and burning or pain when urinating, and pelvic pain; many infections have no symptoms.',
    testing:
      'A molecular test when there is a medical reason, and random testing is not advised.',
    treatment:
      'The doctor determines it because of possible resistance; self-treatment is not advised.',
  },
  chancroid: {
    symptoms:
      'A painful genital ulcer, sometimes with painful swelling of the inguinal lymph nodes.',
    testing:
      'Medical assessment and tests; the appearance of the ulcer alone cannot distinguish it from syphilis and herpes.',
    treatment: 'Please see a specialist doctor.',
  },
  lgv: {
    symptoms:
      'A small transient ulcer, or painful swelling of the lymph nodes, or inflammation, pain or discharge in the rectum.',
    testing: 'Medical assessment and specialist tests.',
    treatment: 'Please see a specialist doctor.',
  },
  trich: {
    symptoms:
      'Discharge, itching and burning when urinating; most people have no symptoms.',
    testing: 'A laboratory test on a sample or swab (such as NAAT).',
    treatment:
      'An antiparasitic medicine prescribed by the doctor, with the partner or partners assessed.',
  },
  other: {
    symptoms:
      'It varies by condition: intense itching, small bumps or skin growths.',
    testing: 'Medical assessment.',
    treatment:
      'A dedicated preparation or treatment of contacts at the same time, depending on the condition.',
  },
  lookalikes: {
    symptoms:
      'Discharge, itching, burning when urinating or lower abdominal pain.',
    testing: 'Medical assessment, and a urine test may be needed.',
    treatment:
      'The doctor determines it according to the cause (bacterial or fungal).',
  },
  'anal-fissure-hemorrhoids': {
    symptoms: 'Pain or burning when passing stool, bright red blood, swelling or a lump around the anus.',
    testing: 'Examination by a dermatology and venereology doctor to tell it from warts and infections.',
    treatment: 'Soft stools and gentle care; the doctor chooses treatment for the case.',
  },
  'hormones-transgender': {
    symptoms: 'Gradual changes depending on the hormone therapy, varying by person.',
    testing: 'Doctor follow-up and regular blood tests before and during therapy.',
    treatment: 'Hormone therapy only under medical supervision, never self-dosed.',
  },
  'vaginal-health': {
    symptoms: 'Normal clear or white discharge; fishy smell, severe itching or yellow/green colour needs a check.',
    testing: 'Examination and tests to distinguish BV, yeast and sexually transmitted infections.',
    treatment: 'The vagina cleans itself; no douching, treatment by cause after diagnosis.',
  },
  'safe-abortion': {
    symptoms: 'Unplanned or unwanted pregnancy, or questions about ending pregnancy safely.',
    testing: 'Confirm pregnancy and duration, medical assessment, exclude ectopic pregnancy if pain or bleeding.',
    treatment: 'Recommended medication or procedural method by pregnancy duration, with aftercare and contraception.',
  },
  'positive-sexual-health': {
    symptoms: 'Questions about consent, pleasure, boundaries, communication and body acceptance.',
    testing: 'Regular STI testing according to sexual activity, even without symptoms.',
    treatment: 'Clear communication, ongoing consent, condoms and lubricant, care if pain or anxiety.',
  },
  'female-genital-mutilation': {
    symptoms: 'Cutting girls genitals with no medical reason; pain, infections, urinary, menstrual or sexual problems.',
    testing: 'Respectful medical and psychological assessment if needed, urgent protection for a girl at risk.',
    treatment: 'No health benefit and criminalised in Egypt; care for complications and non-judgemental support.',
  },
  'menstrual-cycle-mood': {
    symptoms: 'Mood, energy, desire and pain changes around periods; PMS or PMDD for some.',
    testing: 'Track cycle and mood; assessment for severe pain, heavy bleeding or collapsed mood.',
    treatment: 'Sleep, movement and balanced food; medical or psychological treatment if life is affected.',
  },
  'beauty-standards': {
    symptoms: 'Anxiety about looks, weight, colour and hair from changing standards and social media.',
    testing: 'Psychological support for mirror or food obsession or intense self-hatred.',
    treatment: 'Body acceptance and free choice; caution with lightening products and harmful procedures.',
  },
};
