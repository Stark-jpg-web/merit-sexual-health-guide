import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

type Sub = NonNullable<GuideSection['subsections']>[number];
const table = (headers: string[], rows: string) => ({
  headers,
  rows: rows.split(';').map((r) => r.split('|')),
});
const subs: Sub[] = [
  {
    title: 'Infecciones que se pueden transmitir',
    bullets: [
      'Gonorrea: puede infectar la garganta al practicar sexo oral con una persona infectada. Puede causar dolor de garganta, pero la mayoría de las infecciones de garganta pueden no presentar síntomas.',
      'Sífilis: se transmite por contacto con una llaga sifilítica en la boca o los genitales. Puede aparecer una llaga indolora en la boca, los labios o los genitales.',
      'Herpes (HSV-1 / HSV-2): se transmite por contacto directo con la piel o las mucosas infectadas, incluso sin llagas visibles. El herpes oral puede pasar a los genitales y viceversa.',
      'VPH: se transmite por contacto directo de piel o mucosas. Algunos tipos causan verrugas; algunos tipos de alto riesgo se relacionan con cánceres de boca y garganta, incluidas las amígdalas.',
      'Clamidia: puede infectar la garganta tras el sexo oral. A menudo no causa síntomas claros y puede pasar de la garganta a los genitales.',
      'VIH: la probabilidad de transmisión por sexo oral es muy baja en comparación con el sexo anal o vaginal, y no es una vía común. Baja no significa imposible.',
    ],
  },
  {
    title: 'Otras infecciones relacionadas con el sexo oral-anal',
    paragraphs: ['El contacto boca-ano (anilingus) también puede transmitir:'],
    table: table(
      ['Infección', 'Cómo se transmite'],
      'Hepatitis A|Contaminación fecal;Hepatitis B|Fluidos corporales y contacto sexual;Shigella|Contaminación fecal;Salmonella|Contaminación fecal;Giardia (parásito)|Contaminación fecal;E. coli|Algunas cepas, por contaminación fecal',
    ),
  },
  {
    title: '¿El riesgo varía según la práctica?',
    paragraphs: ['No todas las infecciones son igualmente probables en cada práctica.'],
    table: table(
      ['Práctica', 'Infecciones posibles'],
      'Boca-pene (felandación)|Gonorrea, clamidia, sífilis, herpes, VPH;Boca-vagina (cunnilingus)|Herpes, sífilis, VPH, gonorrea;Boca-ano (anilingus)|Hepatitis A y B, parásitos, bacterias intestinales',
    ),
  },
  {
    title: 'Síntomas a los que prestar atención',
    paragraphs: ['Pueden aparecer algunos síntomas después de la exposición, como:'],
    bullets: [
      'Dolor de garganta persistente o recurrente.',
      'Llagas o ampollas en la boca o alrededor de los labios.',
      'Manchas o cambios inusuales en la boca.',
      'Ganglios inflamados en el cuello.',
      'Flujo genital inusual.',
      'Llagas o verrugas genitales.',
      'Un sarpullido sin explicación.',
    ],
    note: {
      tone: 'note',
      title: 'Nota',
      text: 'No tener síntomas no descarta una infección, y los síntomas por sí solos no permiten diagnosticar ninguna infección.',
    },
  },
  {
    title: 'Cómo reducir el riesgo',
    bullets: [
      'Preservativos: usar uno durante el sexo oral con un pene reduce la probabilidad de transmitir muchas infecciones.',
      'Dique dental: una lámina fina de látex o silicona usada en el sexo oral-vaginal u oral-anal para reducir el contacto directo.',
      'Vacunas: vacúnate contra la hepatitis B y el VPH según las recomendaciones médicas.',
      'Pruebas: hazte las pruebas adecuadas al tipo de exposición, incluida una muestra de garganta si se sospecha gonorrea o clamidia.',
      'Es mejor evitar el sexo oral si hay llagas, ampollas o sangrado en la boca o los genitales, hasta que un médico lo valore.',
    ],
  },
  {
    title: '¿Qué pruebas hacer después de una exposición?',
    table: table(
      ['Infección', 'Prueba'],
      'Gonorrea|Muestra de garganta (NAAT);Clamidia|Muestra de garganta (NAAT);Sífilis|Análisis de sangre (RPR/VDRL con confirmación);Herpes|Muestra PCR de una llaga activa;VPH|Valoración clínica; no hay cribado bucal rutinario aprobado;VIH|Prueba Ag/Ab de 4.ª generación, según el tiempo desde la exposición;Hepatitis B|HBsAg, anti-HBs y anti-HBc según el caso;Hepatitis A|Pruebas si se sospecha infección',
    ),
    note: {
      tone: 'info',
      title: 'Importante',
      text: 'Informa al médico del tipo de exposición: un análisis de orina o una muestra genital sola no descarta una infección de garganta.',
    },
  },
  {
    title: 'Creencias erróneas frecuentes',
    table: table(
      ['Creencia', 'Realidad'],
      'El sexo oral no transmite infecciones|Falso: puede transmitir varias;Sin síntomas no hay infección|Falso;Enjuagarse la boca después previene la infección|No hay pruebas de que lo haga;El VIH se transmite fácilmente por sexo oral|Falso: la probabilidad es muy baja;El preservativo protege del 100 % de todo|Falso: algunas infecciones pasan por la piel no cubierta;No se puede tener gonorrea en la garganta|Falso',
    ),
  },
];

export const oralSectionEs: GuideSection = {
  ...oralSection,
  kicker: 'Vía de transmisión',
  title: 'Sexo oral e infecciones de transmisión sexual',
  shortLabel: 'Sexo oral',
  summary:
    'El riesgo depende del tipo de contacto, de dónde está la infección, de si hay llagas o heridas en la boca o los genitales y de la protección usada.',
  paragraphs: [
    'El sexo oral consiste en usar la boca o la lengua para estimular los genitales o el ano de otra persona.',
    'Varias ITS pueden transmitirse así, de la boca a los genitales o al revés, incluso cuando ninguna de las dos personas tiene síntomas claros.',
    'El sexo oral no está exento de riesgo, y no tener síntomas no significa que no haya infección.',
  ],
  subsections: subs,
  searchKeywords:
    'sexo oral felación cunnilingus anilingus dolor de garganta dique dental ITS VPH VIH',
};
