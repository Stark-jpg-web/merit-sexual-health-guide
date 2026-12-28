import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

type Sub = NonNullable<GuideSection['subsections']>[number];
const table = (headers: string[], rows: string) => ({
  headers,
  rows: rows.split(';').map((r) => r.split('|')),
});
const subs: Sub[] = [
  {
    title: 'Les infections qui peuvent se transmettre',
    bullets: [
      'Gonorrhée : peut infecter la gorge lors d’un rapport oral avec une personne infectée. Elle peut provoquer un mal de gorge, mais la plupart des infections de la gorge peuvent être sans symptômes.',
      'Syphilis : se transmet par contact avec un chancre syphilitique sur la bouche ou les organes génitaux. Un chancre indolore peut apparaître sur la bouche, les lèvres ou les organes génitaux.',
      'Herpès (HSV-1 / HSV-2) : se transmet par contact direct avec la peau ou les muqueuses infectées, même sans lésions visibles. L’herpès buccal peut passer aux organes génitaux et inversement.',
      'HPV : se transmet par contact direct cutané ou muqueux. Certains types provoquent des verrues ; certains types à haut risque sont liés aux cancers de la bouche et de la gorge, y compris des amygdales.',
      'Chlamydia : peut infecter la gorge après un rapport oral. Elle ne cause souvent aucun symptôme clair et peut passer de la gorge aux organes génitaux.',
      'VIH : le risque de transmission par rapport oral est très faible par rapport au rapport anal ou vaginal, et ce n’est pas une voie courante. Faible ne veut pas dire impossible.',
    ],
  },
  {
    title: 'Autres infections liées au rapport oral-anal',
    paragraphs: ['Le contact bouche-anus (anilingus) peut aussi transmettre :'],
    table: table(
      ['Infection', 'Mode de transmission'],
      'Hépatite A|Contamination fécale;Hépatite B|Liquides corporels et contact sexuel;Shigella|Contamination fécale;Salmonelle|Contamination fécale;Giardia (parasite)|Contamination fécale;E. coli|Certaines souches, par contamination fécale',
    ),
  },
  {
    title: 'Le risque diffère-t-il selon la pratique ?',
    paragraphs: ['Toutes les infections ne sont pas également probables selon la pratique.'],
    table: table(
      ['Pratique', 'Infections possibles'],
      'Bouche-pénis (fellation)|Gonorrhée, chlamydia, syphilis, herpès, HPV;Bouche-vagin (cunnilingus)|Herpès, syphilis, HPV, gonorrhée;Bouche-anus (anilingus)|Hépatites A et B, parasites, bactéries digestives',
    ),
  },
  {
    title: 'Symptômes à surveiller',
    paragraphs: ['Certains symptômes peuvent apparaître après une exposition, notamment :'],
    bullets: [
      'Un mal de gorge persistant ou récurrent.',
      'Des plaies ou des cloques dans la bouche ou autour des lèvres.',
      'Des taches ou modifications inhabituelles dans la bouche.',
      'Des ganglions gonflés dans le cou.',
      'Des écoulements génitaux inhabituels.',
      'Des plaies ou des verrues génitales.',
      'Une éruption cutanée inexpliquée.',
    ],
    note: {
      tone: 'note',
      title: 'Remarque',
      text: 'L’absence de symptômes n’exclut pas une infection, et les symptômes seuls ne permettent pas de diagnostiquer une infection.',
    },
  },
  {
    title: 'Comment réduire le risque',
    bullets: [
      'Préservatifs : en utiliser un lors d’un rapport oral sur un pénis réduit le risque de transmission de nombreuses infections.',
      'Digue dentaire : une fine feuille en latex ou en silicone utilisée lors d’un rapport oral-vaginal ou oral-anal pour réduire le contact direct.',
      'Vaccins : faites-vous vacciner contre l’hépatite B et le HPV selon les recommandations médicales.',
      'Dépistage : faites les tests adaptés au type d’exposition, y compris un prélèvement de gorge en cas de suspicion de gonorrhée ou de chlamydia.',
      'Il est préférable d’éviter les rapports oraux en présence de plaies, de cloques ou de saignements dans la bouche ou les organes génitaux, jusqu’à un avis médical.',
    ],
  },
  {
    title: 'Quels tests après une exposition ?',
    table: table(
      ['Infection', 'Test'],
      'Gonorrhée|Prélèvement de gorge (NAAT);Chlamydia|Prélèvement de gorge (NAAT);Syphilis|Analyse de sang (RPR/VDRL avec confirmation);Herpès|Prélèvement PCR sur une lésion active;HPV|Évaluation clinique ; pas de dépistage buccal systématique approuvé;VIH|Test Ag/Ab de 4e génération, adapté au délai depuis l’exposition;Hépatite B|HBsAg, anti-HBs et anti-HBc selon le cas;Hépatite A|Tests en cas de suspicion d’infection',
    ),
    note: {
      tone: 'info',
      title: 'Important',
      text: 'Dites au médecin quel type d’exposition a eu lieu : un test urinaire ou un prélèvement génital seul n’exclut pas une infection de la gorge.',
    },
  },
  {
    title: 'Idées fausses courantes',
    table: table(
      ['Croyance', 'Réalité'],
      'Le rapport oral ne transmet pas d’infections|Faux : il peut en transmettre plusieurs;Aucun symptôme signifie aucune infection|Faux;Se rincer la bouche après protège de l’infection|Aucune preuve ne le démontre;Le VIH se transmet facilement par le rapport oral|Faux : le risque est très faible;Le préservatif protège à 100 % de tout|Faux : certaines infections passent par la peau non couverte;On ne peut pas avoir de gonorrhée dans la gorge|Faux',
    ),
  },
];

export const oralSectionFr: GuideSection = {
  ...oralSection,
  kicker: 'Voie de transmission',
  title: 'Rapport oral et infections sexuellement transmissibles',
  shortLabel: 'Rapport oral',
  summary:
    'Le risque dépend du type de contact, de l’endroit où se trouve l’infection, de la présence de plaies ou de coupures dans la bouche ou les organes génitaux, et de la protection utilisée.',
  paragraphs: [
    'Le rapport oral consiste à utiliser la bouche ou la langue pour stimuler les organes génitaux ou l’anus d’une autre personne.',
    'Plusieurs IST peuvent se transmettre ainsi, de la bouche aux organes génitaux ou inversement, même lorsque aucune des deux personnes n’a de symptômes clairs.',
    'Le rapport oral n’est pas sans risque, et l’absence de symptômes ne signifie pas qu’il n’y a pas d’infection.',
  ],
  subsections: subs,
  searchKeywords:
    'rapport oral fellation cunnilingus anilingus mal de gorge digue dentaire IST HPV VIH',
};
