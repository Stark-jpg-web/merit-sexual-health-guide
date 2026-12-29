import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

export const oralSectionFr: GuideSection = {
  ...oralSection,
  kicker: 'Voie de transmission',
  title: 'Sexe oral et infections sexuellement transmissibles',
  shortLabel: 'Sexe oral',
  summary:
    'Le risque dépend du type de contact, du siège de l’infection, de la présence d’ulcères ou de coupures dans la bouche ou sur les organes génitaux, et de la protection utilisée.',
  paragraphs: [
    'Le sexe oral consiste à utiliser la bouche ou la langue pour stimuler les organes génitaux ou l’anus d’une autre personne.',
    'Plusieurs IST peuvent se transmettre de cette façon, de la bouche aux organes génitaux ou inversement, même lorsqu’aucune des deux personnes n’a de symptômes nets.',
    'Le sexe oral n’est pas sans risque, et l’absence de symptômes ne signifie pas qu’il n’y a pas d’infection.',
  ],
  subsections: [
    {
      title: 'Infections pouvant se transmettre',
      bullets: [
        'Gonorrhée : peut infecter la gorge lors d’un sexe oral avec une personne infectée. Elle peut provoquer un mal de gorge, mais la plupart des infections de la gorge peuvent ne donner aucun symptôme.',
        'Syphilis : se transmet par contact avec un chancre syphilitique sur la bouche ou les organes génitaux. Un ulcère indolore peut apparaître sur la bouche, les lèvres ou les organes génitaux.',
        'Herpès (HSV-1 / HSV-2) : se transmet par contact direct avec une peau ou des muqueuses infectées, même sans ulcère visible. L’herpès buccal peut passer aux organes génitaux et inversement.',
        'HPV : se transmet par contact direct avec la peau ou les muqueuses. Certains types provoquent des verrues ; certains types à haut risque sont associés à des cancers de la bouche et de la gorge, y compris des amygdales.',
        'Chlamydia : peut infecter la gorge après un sexe oral. Elle ne provoque souvent aucun symptôme net et peut passer de la gorge aux organes génitaux.',
        'VIH : la probabilité de transmission par le sexe oral est très faible par rapport aux rapports anaux ou vaginaux, et ce n’est pas une voie de transmission fréquente. Faible ne veut pas dire impossible.',
      ],
    },
    {
      title: 'Autres infections liées au sexe oral-anal',
      paragraphs: ['Le contact bucco-anal (anulingus) peut aussi transmettre :'],
      table: {
        headers: ['Infection', 'Mode de transmission'],
        rows: [
          ['Hépatite A', 'Contamination fécale'],
          ['Hépatite B', 'Liquides corporels et contact sexuel'],
          ['Shigella', 'Contamination fécale'],
          ['Salmonella', 'Contamination fécale'],
          ['Giardia (parasite)', 'Contamination fécale'],
          ['E. coli', 'Certaines souches, par contamination fécale'],
        ],
      },
    },
    {
      title: 'Le risque varie-t-il selon la pratique ?',
      paragraphs: ['Toutes les infections ne sont pas aussi probables avec chaque pratique.'],
      table: {
        headers: ['Pratique', 'Infections possibles'],
        rows: [
          ['Bouche sur le pénis (fellation)', 'Gonorrhée, chlamydia, syphilis, herpès, HPV'],
          ['Bouche sur le vagin (cunnilingus)', 'Herpès, syphilis, HPV, gonorrhée'],
          ['Bouche sur l’anus (anulingus)', 'Hépatites A et B, parasites, bactéries intestinales'],
        ],
      },
    },
    {
      title: 'Symptômes à surveiller',
      paragraphs: ['Certains symptômes peuvent apparaître après une exposition, notamment :'],
      bullets: [
        'Un mal de gorge persistant ou récurrent.',
        'Des ulcères ou des vésicules dans la bouche ou autour des lèvres.',
        'Des plaques ou des changements inhabituels dans la bouche.',
        'Des ganglions gonflés dans le cou.',
        'Des écoulements génitaux inhabituels.',
        'Des ulcères ou des verrues génitaux.',
        'Une éruption cutanée inexpliquée.',
      ],
      note: {
        tone: 'note',
        title: 'Remarque',
        text: 'L’absence de symptômes n’exclut pas une infection, et les symptômes seuls ne permettent de diagnostiquer aucune infection.',
      },
    },
    {
      title: 'Comment réduire le risque',
      bullets: [
        'Préservatif : l’utiliser pendant un sexe oral sur un pénis réduit la probabilité de transmettre de nombreuses infections.',
        'Digue dentaire : une fine feuille de latex ou de silicone utilisée pendant un sexe oral-vaginal ou oral-anal pour réduire le contact direct.',
        'Vaccins : faites-vous vacciner contre l’hépatite B et le HPV selon les recommandations médicales.',
        'Dépistage : faites des tests adaptés au type d’exposition, y compris un prélèvement de gorge si une gonorrhée ou une chlamydia est suspectée.',
        'Il vaut mieux éviter le sexe oral en présence d’ulcères, de vésicules ou de saignements dans la bouche ou sur les organes génitaux, jusqu’à ce qu’un médecin ait examiné.',
      ],
    },
    {
      title: 'Quels tests après une exposition ?',
      table: {
        headers: ['Infection', 'Test'],
        rows: [
          ['Gonorrhée', 'Prélèvement de gorge (NAAT)'],
          ['Chlamydia', 'Prélèvement de gorge (NAAT)'],
          ['Syphilis', 'Prise de sang (RPR/VDRL avec confirmation)'],
          ['Herpès', 'Écouvillonnage PCR d’un ulcère actif'],
          ['HPV', 'Évaluation clinique ; pas de dépistage buccal de routine approuvé'],
          ['VIH', 'Test Ag/Ab de 4e génération, au moment adapté par rapport à l’exposition'],
          ['Hépatite B', 'HBsAg, anti-HBs et anti-HBc selon les besoins'],
          ['Hépatite A', 'Tests si une infection est suspectée'],
        ],
      },
      note: {
        tone: 'info',
        title: 'Important',
        text: 'Dites au médecin de quel type d’exposition il s’agissait : un test urinaire ou un prélèvement génital seul n’exclut pas une infection de la gorge.',
      },
    },
    {
      title: 'Idées reçues fréquentes',
      table: {
        headers: ['Croyance', 'Réalité'],
        rows: [
          ['Le sexe oral ne transmet pas d’infections', 'Faux : il peut en transmettre plusieurs'],
          ['Pas de symptômes, pas d’infection', 'Faux'],
          ['Se rincer la bouche après empêche l’infection', 'Aucune preuve ne le montre'],
          ['Le VIH se transmet facilement par le sexe oral', 'Faux : la probabilité est très faible'],
          [
            'Les préservatifs protègent à 100 % contre tout',
            'Faux : certaines infections se transmettent par la peau non couverte',
          ],
          ['On ne peut pas avoir de gonorrhée dans la gorge', 'Faux'],
        ],
      },
    },
  ],
  searchKeywords:
    'sexe oral fellation cunnilingus anulingus mal de gorge digue dentaire IST HPV VIH',
};
