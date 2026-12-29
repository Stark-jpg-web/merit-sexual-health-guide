/**
 * Disease images: medical photos of humans only (no virus illustrations,
 * microscopy or diagrams), shown blurred until the reader taps to reveal.
 * Diseases with no suitable licence-clean human photo have no image.
 * The HPV, chlamydia and genital-herpes photos are explicit clinical
 * images; they sit behind the same blur + «محتوى حساس» label, with
 * captions stating exactly what they show, so revealing them is an
 * informed choice.
 *
 * Every image was licence-checked individually at download (2026-12-29):
 * CDC PHIL details pages state "Permission is not required for public
 * domain images … with appropriate attribution" for each PHIL id below;
 * the mpox photo is CC BY 4.0 (Pakala et al., Cureus 2023, PMC10413802),
 * cropped/resized with attribution. Genital images are cropped tight to
 * the lesion to minimise surrounding anatomy.
 * Files are SVG-wrapped JPEGs (base64), the same pattern as
 * public/images/prep-bottle.svg.
 *
 * Captions/alt exist in Arabic and English; other languages fall back to
 * the English caption (UI strings around the image are translated via the
 * guide.images.* dictionary keys).
 */
export interface DiseaseImage {
  /** Relative path served from public/, e.g. ./images/diseases/syphilis.svg */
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
  /** All disease images are human clinical photos. */
  kind: 'skin';
}

const phil = (id: number) => `https://phil.cdc.gov/Details.aspx?pid=${id}`;
const PHIL_LICENCE = 'Public domain (CDC PHIL)';

export const DISEASE_IMAGES: Record<string, DiseaseImage[]> = {
  mpox: [{
    file: './images/diseases/mpox-rash.svg',
    width: 690,
    height: 520,
    captionAr: 'آفات المبوكس (جدري القردة) على ذراع شخص بالغ: بثور بارزة شاحبة وصلبة، بعضها له انخفاض في المنتصف. الشكل يختلف كثيراً من شخص لآخر — قد تكون الآفات قليلة أو كثيرة وتظهر في أي مكان، بما فيه الوجه واليدين والفم والأعضاء التناسلية أو حول فتحة الشرج؛ وهذه الصورة مثال واحد فقط.',
    captionEn: 'Mpox lesions on an adult’s arm: raised, pale, firm spots/pustules, some with a dimpled centre. Presentation varies a lot — lesions can be few or many and may appear anywhere, including the face, hands, mouth, genitals or around the anus; this photo shows only one example.',
    altAr: 'صورة قريبة لذراع وكوع شخص بالغ عليهما عدة بثور بارزة شاحبة للمبوكس، بعضها له انخفاض في المنتصف',
    altEn: 'Close-up of an adult’s arm and elbow with several raised pale mpox pustules, some dimpled in the centre',
    credit: 'Pakala et al., Cureus 2023, CC BY 4.0 (cropped/resized)',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10413802/',
    licence: 'CC BY 4.0',
    kind: 'skin',
  }],
  syphilis: [{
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
    kind: 'skin',
  }],
  herpes: [{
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
    kind: 'skin',
  }],
  'genital-herpes': [{
    file: './images/diseases/herpes-genital.svg',
    width: 476,
    height: 358,
    captionAr: 'صورة طبية صريحة: بثور حمراء صغيرة على جسم القضيب في نوبة هربس تناسلي. الهربس التناسلي يسببه فيروسا HSV-1 وHSV-2، وشكله يختلف من شخص لآخر وقد يكون خفيفاً جداً أو بلا أي علامات باينة.',
    captionEn: 'Explicit clinical photo: small red blisters on the shaft of the penis during a genital herpes outbreak. Genital herpes is caused by both HSV-1 and HSV-2; its appearance varies between people and can be very mild or have no visible signs at all.',
    altAr: 'صورة طبية قريبة لجسم قضيب عليه بثور حمراء صغيرة من الهربس التناسلي',
    altEn: 'Close clinical photo of a penile shaft with small red genital herpes blisters',
    credit: 'CDC PHIL #6480 / Susan Lindsley',
    sourceUrl: phil(6480),
    licence: PHIL_LICENCE,
    kind: 'skin',
  }],
  gonorrhea: [{
    file: './images/diseases/gonorrhea.svg',
    width: 700,
    height: 460,
    captionAr: 'آفة جلدية على المعصم والساعد في حالة سيلان منتشر في الجسم. هذه مضاعفة غير شائعة وليست الشكل المعتاد للسيلان، لكنها علامة تستدعي تقييماً طبياً عاجلاً.',
    captionEn: 'Skin lesion on the wrist and forearm in disseminated gonorrhoea. This is an uncommon complication, not the usual presentation of gonorrhoea, but it needs urgent medical assessment.',
    altAr: 'ساعد ومعصم شخص عليهما احمرار وآفة جلدية صغيرة بسبب سيلان منتشر',
    altEn: 'A person’s forearm and wrist with redness and a small skin lesion from disseminated gonorrhoea',
    credit: 'CDC PHIL #16325 / Dr. S. E. Thompson, Jim Pledger',
    sourceUrl: phil(16325),
    licence: PHIL_LICENCE,
    kind: 'skin',
  }],
  hpv: [{
    file: './images/diseases/hpv.svg',
    width: 315,
    height: 297,
    captionAr: 'صورة طبية صريحة: ثآليل تناسلية (كونديلوما) حول طرف القضيب والقلفة بسبب فيروس الورم الحليمي البشري (HPV). الثآليل التناسلية شكلها وحجمها يختلفان، وكثير من إصابات HPV لا تظهر لها أي ثآليل.',
    captionEn: 'Explicit clinical photo: genital warts (condylomata acuminata) around the tip of the penis and foreskin, caused by human papillomavirus (HPV). Genital warts vary in shape and size, and many HPV infections cause no warts at all.',
    altAr: 'صورة طبية قريبة مقصوصة لمجموعة ثآليل تناسلية بجانب حشفة القضيب',
    altEn: 'Tightly cropped close clinical photo of a cluster of genital warts beside the glans',
    credit: 'CDC PHIL #16414 / Jim Pledger',
    sourceUrl: phil(16414),
    licence: PHIL_LICENCE,
    kind: 'skin',
  }],
  chlamydia: [{
    file: './images/diseases/chlamydia.svg',
    width: 322,
    height: 354,
    captionAr: 'صورة طبية صريحة: عنق رحم ملتهب (تآكل واحمرار) كما يظهر بمنظار عنق الرحم أثناء فحص طبي لدى مصابة بالكلاميديا. أغلب المصابين بالكلاميديا التناسلية لا تظهر عليهم أي علامات مرئية — والتحليل هو الطريقة الوحيدة للتأكد.',
    captionEn: 'Explicit clinical photo: inflamed cervix (erosion and redness) seen through a colposcope during a clinical examination in a person with chlamydia. Most people with genital chlamydia have no visible signs at all — testing is the only way to know.',
    altAr: 'صورة بمنظار عنق الرحم لعنق رحم أحمر ملتهب بسبب الكلاميديا',
    altEn: 'Colposcopic view of a red, inflamed cervix due to chlamydia',
    credit: 'CDC PHIL #3795 / Dr. Lourdes Fraw, Jim Pledger',
    sourceUrl: phil(3795),
    licence: PHIL_LICENCE,
    kind: 'skin',
  }],
  lgv: [{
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
    kind: 'skin',
  }],
};

/**
 * Small thumbnail for guide cards/TOC (160px files in
 * public/images/diseases/thumbs/), displayed blurred in the list.
 */
export function diseaseThumb(slug: string): string | undefined {
  const images = DISEASE_IMAGES[slug];
  if (!images?.length) return undefined;
  const chosen = images[0];
  return chosen.file.replace('/images/diseases/', '/images/diseases/thumbs/');
}
