/**
 * Disease images (one per disease article): mild images shown directly;
 * 'moderate' photos of a person with visible lesions shown blurred until
 * the reader taps to reveal them.
 *
 * Every image was licence-checked individually at download (2026-12-29):
 * CDC PHIL details pages state "Permission is not required for public
 * domain images … with appropriate attribution" for each PHIL id below;
 * the two Wikimedia Commons files are marked Public domain on their file
 * pages (verified via the Commons API extmetadata). No graphic/explicit
 * genital images are used. Files are SVG-wrapped JPEGs (base64), the same
 * pattern as public/images/prep-bottle.svg, resized to ≤1000px wide.
 *
 * Captions/alt exist in Arabic and English; other languages fall back to
 * the English caption (UI strings around the image are translated via the
 * guide.images.* dictionary keys).
 */
export interface DiseaseImage {
  /** Relative path served from public/, e.g. ./images/diseases/hiv.svg */
  file: string;
  width: number;
  height: number;
  captionAr: string;
  captionEn: string;
  altAr: string;
  altEn: string;
  /** Short attribution shown under the image. */
  credit: string;
  /** Page the image came from (licence record). */
  sourceUrl: string;
  licence: string;
  sensitivity: 'mild' | 'moderate';
}

const phil = (id: number) => `https://phil.cdc.gov/Details.aspx?pid=${id}`;
const PHIL_LICENCE = 'Public domain (CDC PHIL)';

export const DISEASE_IMAGES: Record<string, DiseaseImage> = {
  hiv: {
    file: './images/diseases/hiv.svg',
    width: 700,
    height: 700,
    captionAr: 'رسم توضيحي لفيروس نقص المناعة البشرية (HIV) يبيّن الغلاف الخارجي والمادة الوراثية بداخله.',
    captionEn: 'Illustration of the human immunodeficiency virus (HIV), showing its outer envelope and the genetic material inside.',
    altAr: 'رسم ثلاثي الأبعاد لجسيم فيروس HIV الكروي بسطح مغطى بنتوءات',
    altEn: '3D illustration of a spherical HIV particle covered in surface spikes',
    credit: 'CDC PHIL #18163 / NIAID',
    sourceUrl: phil(18163),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  hav: {
    file: './images/diseases/hav.svg',
    width: 700,
    height: 537,
    captionAr: 'صورة بالمجهر الإلكتروني لمجموعة صغيرة من فيروس التهاب الكبد A.',
    captionEn: 'Electron micrograph of a small cluster of hepatitis A virus particles.',
    altAr: 'جسيمات فيروس التهاب الكبد A كما تظهر تحت المجهر الإلكتروني',
    altEn: 'Hepatitis A virus particles seen under an electron microscope',
    credit: 'CDC PHIL #2739',
    sourceUrl: phil(2739),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  hbv: {
    file: './images/diseases/hbv.svg',
    width: 700,
    height: 493,
    captionAr: 'صورة بالمجهر الإلكتروني لجسيمات فيروس التهاب الكبد B (الجسيمات الدائرية المعروفة بجسيمات داين).',
    captionEn: 'Electron micrograph of hepatitis B virus particles (the round virions known as Dane particles).',
    altAr: 'جسيمات برتقالية دائرية لفيروس التهاب الكبد B تحت المجهر الإلكتروني',
    altEn: 'Round orange hepatitis B virus particles under an electron microscope',
    credit: 'CDC PHIL #10755',
    sourceUrl: phil(10755),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  hcv: {
    file: './images/diseases/hcv.svg',
    width: 960,
    height: 720,
    captionAr: 'رسم مبسّط لدورة تكاثر فيروس التهاب الكبد C داخل خلية الكبد (التسميات داخل الرسم بالإنجليزية).',
    captionEn: 'Simplified diagram of the hepatitis C virus replication cycle inside a liver cell.',
    altAr: 'رسم يوضح مراحل دخول فيروس التهاب الكبد C إلى الخلية وتكاثره وخروجه منها',
    altEn: 'Diagram showing hepatitis C virus entering a cell, replicating, and being released',
    credit: 'Graham Beards, via Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:HepC_replication.png',
    licence: 'Public domain (Wikimedia Commons)',
    sensitivity: 'mild',
  },
  mpox: {
    file: './images/diseases/mpox.svg',
    width: 700,
    height: 640,
    captionAr: 'صورة ملوّنة بالمجهر الإلكتروني لجسيمات فيروس جدري القردة (المبوكس).',
    captionEn: 'Colourised electron micrograph of mpox virus particles.',
    altAr: 'جسيمات خضراء لفيروس المبوكس تحت المجهر الإلكتروني',
    altEn: 'Green mpox virus particles under an electron microscope',
    credit: 'CDC PHIL #26499 / NIAID',
    sourceUrl: phil(26499),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  syphilis: {
    file: './images/diseases/syphilis.svg',
    width: 700,
    height: 460,
    captionAr: 'طفح جلدي على راحتي اليدين في المرحلة الثانية من الزهري. الطفح قد يختفي وحده، لكن العدوى تظل موجودة وتحتاج علاجاً.',
    captionEn: 'Rash on the palms of the hands in secondary syphilis. The rash can clear on its own, but the infection remains and needs treatment.',
    altAr: 'راحتا يدين عليهما بقع بنية محمرة من طفح الزهري في مرحلته الثانية',
    altEn: 'Palms of both hands with reddish-brown spots from a secondary syphilis rash',
    credit: 'CDC PHIL #16749',
    sourceUrl: phil(16749),
    licence: PHIL_LICENCE,
    sensitivity: 'moderate',
  },
  hpv: {
    file: './images/diseases/hpv.svg',
    width: 1000,
    height: 752,
    captionAr: 'رسم ثلاثي الأبعاد لغلاف فيروس الورم الحليمي البشري (HPV) فوق صورة بالمجهر الإلكتروني لجسيمات الفيروس.',
    captionEn: '3D rendering of the human papillomavirus (HPV) capsid over an electron micrograph of HPV particles.',
    altAr: 'كرات حمراء تمثل غلاف فيروس HPV فوق خلفية من جسيمات الفيروس بالمجهر الإلكتروني',
    altEn: 'Red spheres representing the HPV capsid over a background of virus particles from an electron micrograph',
    credit: 'NIAID, via Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:HumanPapillomavirus.jpg',
    licence: 'Public domain (Wikimedia Commons)',
    sensitivity: 'mild',
  },
  herpes: {
    file: './images/diseases/herpes.svg',
    width: 700,
    height: 485,
    captionAr: 'قرحة برد (هربس فموي HSV-1) على الشفة السفلى. هذه صورة للهربس الفموي وليست للهربس التناسلي، لكن شكل البثور متشابه.',
    captionEn: 'A cold sore (oral herpes, HSV-1) on the lower lip. This shows oral herpes, not genital herpes, but the blisters look similar.',
    altAr: 'بثرة هربس فموي حمراء على الشفة السفلى لشخص',
    altEn: 'A red oral herpes blister on a person’s lower lip',
    credit: 'CDC PHIL #1573',
    sourceUrl: phil(1573),
    licence: PHIL_LICENCE,
    sensitivity: 'moderate',
  },
  chlamydia: {
    file: './images/diseases/chlamydia.svg',
    width: 700,
    height: 460,
    captionAr: 'صورة مجهرية لأجسام الاحتواء التي تكوّنها بكتيريا الكلاميديا داخل خلايا مزروعة في المختبر.',
    captionEn: 'Micrograph of the inclusion bodies Chlamydia trachomatis bacteria form inside cultured cells in the laboratory.',
    altAr: 'خلايا تحت المجهر بداخلها تجمعات داكنة من بكتيريا الكلاميديا',
    altEn: 'Cells under a microscope containing dark clusters of chlamydia bacteria',
    credit: 'CDC PHIL #3802',
    sourceUrl: phil(3802),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  gonorrhea: {
    file: './images/diseases/gonorrhea.svg',
    width: 700,
    height: 464,
    captionAr: 'صورة مجهرية بصبغة غرام لبكتيريا السيلان (النيسيرية البنية) داخل خلايا الدم البيضاء.',
    captionEn: 'Gram-stained micrograph of gonorrhoea bacteria (Neisseria gonorrhoeae) inside white blood cells.',
    altAr: 'خلايا وردية تحت المجهر بداخلها أزواج صغيرة من بكتيريا السيلان',
    altEn: 'Pink cells under a microscope containing small pairs of gonorrhoea bacteria',
    credit: 'CDC PHIL #3846',
    sourceUrl: phil(3846),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  mgen: {
    file: './images/diseases/mgen.svg',
    width: 700,
    height: 540,
    captionAr: 'رسم طبي لبكتيريا الميكوبلازما التناسلية (Mycoplasma genitalium).',
    captionEn: 'Medical illustration of Mycoplasma genitalium bacteria.',
    altAr: 'رسم لبكتيريا ميكوبلازما صغيرة غير منتظمة الشكل',
    altEn: 'Illustration of small, irregularly shaped mycoplasma bacteria',
    credit: 'CDC PHIL #23243 / Jennifer Oosthuizen',
    sourceUrl: phil(23243),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  chancroid: {
    file: './images/diseases/chancroid.svg',
    width: 700,
    height: 472,
    captionAr: 'صورة مجهرية بصبغة غرام لبكتيريا المستدمية الدوكرية المسببة للقرحة اللينة (الشَانكرويد).',
    captionEn: 'Gram-stained micrograph of Haemophilus ducreyi, the bacterium that causes chancroid.',
    altAr: 'بكتيريا صغيرة وردية مصطفة تحت المجهر',
    altEn: 'Small pink bacteria in rows under a microscope',
    credit: 'CDC PHIL #2775',
    sourceUrl: phil(2775),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
  lgv: {
    file: './images/diseases/lgv.svg',
    width: 700,
    height: 479,
    captionAr: 'تضخّم مؤلم في الغدد الليمفاوية بمنطقة الفخذ (أربية) بسبب الورم الحبيبي الليمفي المنقول جنسياً (LGV).',
    captionEn: 'Painfully swollen lymph glands in the groin (buboes) caused by lymphogranuloma venereum (LGV).',
    altAr: 'صورة بالأبيض والأسود لتورم واضح في غدة ليمفاوية بمنطقة الفخذ',
    altEn: 'Black-and-white photo of a prominent swollen lymph gland in the groin',
    credit: 'CDC PHIL #32188',
    sourceUrl: phil(32188),
    licence: PHIL_LICENCE,
    sensitivity: 'moderate',
  },
  trich: {
    file: './images/diseases/trich.svg',
    width: 700,
    height: 464,
    captionAr: 'صورة مجهرية لطفيلي المشعّرة المهبلية (التريكوموناس) في عيّنة مختبرية، ويظهر بسوطه المميز.',
    captionEn: 'Micrograph of the Trichomonas vaginalis parasite in a laboratory sample, showing its characteristic flagella.',
    altAr: 'طفيلي التريكوموناس بيضاوي الشكل بأسواط رفيعة تحت المجهر',
    altEn: 'Oval Trichomonas parasite with thin flagella under a microscope',
    credit: 'CDC PHIL #5238',
    sourceUrl: phil(5238),
    licence: PHIL_LICENCE,
    sensitivity: 'mild',
  },
};
