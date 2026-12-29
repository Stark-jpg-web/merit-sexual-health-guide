/**
 * Illustrative form images: what a vaccine / treatment looks like.
 *
 * Unlike the disease photos (human clinical photos, blurred), these are
 * not sensitive and are shown directly. They are generic stock photos,
 * captioned as illustrative so nobody mistakes them for the exact
 * product Merit provides; no brand is shown or implied.
 *
 * Licence-checked at download (2026-12-29): both are Pexels photos
 * under the Pexels License (free use on websites; credit given anyway,
 * as with the news hero). Files are SVG-wrapped JPEGs (base64), the
 * same pattern as public/images/prep-bottle.svg.
 *
 * Alt/caption text lives in the i18n dictionaries
 * (prevention.vaccinePhoto*, guide.hivTreatmentPhoto*,
 * guide.conscriptionPoster*) with Arabic fallbacks at the call sites.
 *
 * The conscription and disability-pension posters are community
 * awareness posters shared with Merit (permission confirmed by Ali;
 * authors' names and organisation logo removed from the images at his
 * request, so no credit beyond 'community awareness poster' and no
 * source URL).
 */
export interface IllustrativeImage {
  id: string;
  /** Relative path served from public/, e.g. ./images/vaccine-form.svg */
  file: string;
  width: number;
  height: number;
  /** Short attribution shown under the image. */
  credit: string;
  /** Page the image came from (licence record). */
  sourceUrl: string;
  licence: string;
}

export const VACCINE_FORM_IMAGE: IllustrativeImage = {
  id: 'vaccine-form',
  file: './images/vaccine-form.svg',
  width: 700,
  height: 1050,
  credit: 'SHVETS production / Pexels',
  sourceUrl:
    'https://www.pexels.com/photo/medical-practitioner-holding-a-vial-of-vaccine-8413428/',
  licence: 'Pexels License',
};

export const HIV_TREATMENT_FORM_IMAGE: IllustrativeImage = {
  id: 'hiv-treatment-form',
  file: './images/hiv-treatment-form.svg',
  width: 900,
  height: 600,
  credit: 'Etatics Inc. / Pexels',
  sourceUrl: 'https://www.pexels.com/photo/a-close-up-shot-of-pills-13105348/',
  licence: 'Pexels License',
};


export const CONSCRIPTION_POSTER_IMAGE: IllustrativeImage = {
  id: 'conscription-exemption-poster',
  file: './images/conscription-exemption.svg',
  width: 720,
  height: 720,
  credit: 'ملصق توعوي مجتمعي',
  sourceUrl: '',
  licence: 'Community awareness poster (permission confirmed)',
};

export const HIV_DISABILITY_PENSION_POSTER_IMAGE: IllustrativeImage = {
  id: 'hiv-disability-pension-poster',
  file: './images/hiv-disability-pension.svg',
  width: 960,
  height: 590,
  credit: 'ملصق توعوي مجتمعي',
  sourceUrl: '',
  licence: 'Community awareness poster (permission confirmed)',
};

export const ILLUSTRATIVE_IMAGES: IllustrativeImage[] = [
  VACCINE_FORM_IMAGE,
  HIV_TREATMENT_FORM_IMAGE,
  CONSCRIPTION_POSTER_IMAGE,
  HIV_DISABILITY_PENSION_POSTER_IMAGE,
];
