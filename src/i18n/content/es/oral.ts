import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

export const oralSectionEs: GuideSection = {
  ...oralSection,
  kicker: 'Vía de transmisión',
  title: 'Sexo oral e infecciones de transmisión sexual',
  shortLabel: 'Sexo oral',
  summary:
    'El riesgo depende del tipo de contacto, de dónde esté la infección, de si hay úlceras o cortes en la boca o en los genitales, y de la protección que se use.',
  paragraphs: [
    'El sexo oral consiste en usar la boca o la lengua para estimular los genitales o el ano de otra persona.',
    'Varias ITS pueden transmitirse de esta forma, de la boca a los genitales o al revés, incluso cuando ninguna de las dos personas tiene síntomas claros.',
    'El sexo oral no está exento de riesgo, y no tener síntomas no significa que no haya infección.',
  ],
  subsections: [
    {
      title: 'Infecciones que pueden transmitirse',
      bullets: [
        'Gonorrea: puede infectar la garganta durante el sexo oral con una persona infectada. Puede provocar dolor de garganta, pero la mayoría de las infecciones de garganta pueden no dar ningún síntoma.',
        'Sífilis: se transmite por contacto con un chancro sifilítico en la boca o en los genitales. Puede aparecer una úlcera indolora en la boca, los labios o los genitales.',
        'Herpes (VHS-1 / VHS-2): se transmite por contacto directo con piel o mucosas infectadas, incluso sin úlceras visibles. El herpes bucal puede pasar a los genitales y viceversa.',
        'VPH (HPV): se transmite por contacto directo con la piel o las mucosas. Algunos tipos causan verrugas; algunos tipos de alto riesgo se relacionan con cánceres de boca y garganta, incluidas las amígdalas.',
        'Clamidia: puede infectar la garganta después del sexo oral. A menudo no provoca síntomas claros y puede pasar de la garganta a los genitales.',
        'VIH: la probabilidad de transmisión por el sexo oral es muy baja en comparación con el sexo anal o vaginal, y no es una vía frecuente. Baja no significa imposible.',
      ],
    },
    {
      title: 'Otras infecciones relacionadas con el sexo oral-anal',
      paragraphs: ['El contacto bucal-anal (anilingus) también puede transmitir:'],
      table: {
        headers: ['Infección', 'Cómo se transmite'],
        rows: [
          ['Hepatitis A', 'Contaminación fecal'],
          ['Hepatitis B', 'Líquidos corporales y contacto sexual'],
          ['Shigella', 'Contaminación fecal'],
          ['Salmonella', 'Contaminación fecal'],
          ['Giardia (parásito)', 'Contaminación fecal'],
          ['E. coli', 'Algunas cepas, por contaminación fecal'],
        ],
      },
    },
    {
      title: '¿Varía el riesgo según la práctica?',
      paragraphs: ['No todas las infecciones son igual de probables con cada práctica.'],
      table: {
        headers: ['Práctica', 'Infecciones posibles'],
        rows: [
          ['Boca en el pene (felación)', 'Gonorrea, clamidia, sífilis, herpes, VPH (HPV)'],
          ['Boca en la vagina (cunnilingus)', 'Herpes, sífilis, VPH (HPV), gonorrea'],
          ['Boca en el ano (anilingus)', 'Hepatitis A y B, parásitos, bacterias intestinales'],
        ],
      },
    },
    {
      title: 'Síntomas a los que prestar atención',
      paragraphs: ['Algunos síntomas pueden aparecer después de una exposición, entre ellos:'],
      bullets: [
        'Un dolor de garganta persistente o recurrente.',
        'Úlceras o ampollas en la boca o alrededor de los labios.',
        'Manchas o cambios inusuales en la boca.',
        'Ganglios inflamados en el cuello.',
        'Flujo genital inusual.',
        'Úlceras o verrugas genitales.',
        'Una erupción cutánea sin explicación.',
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
        'Preservativo: usarlo durante el sexo oral en un pene reduce la probabilidad de transmitir muchas infecciones.',
        'Barrera bucal (cuadrado de látex): una lámina fina de látex o silicona que se usa durante el sexo oral-vaginal u oral-anal para reducir el contacto directo.',
        'Vacunas: ponerse las vacunas contra la hepatitis B y el VPH (HPV) según la recomendación médica.',
        'Pruebas: hacerse pruebas acordes con el tipo de exposición, incluido un hisopado de garganta si se sospecha gonorrea o clamidia.',
        'Es mejor evitar el sexo oral mientras haya úlceras, ampollas o sangrado en la boca o en los genitales, hasta que lo revise un médico.',
      ],
    },
    {
      title: '¿Qué pruebas después de una exposición?',
      table: {
        headers: ['Infección', 'Prueba'],
        rows: [
          ['Gonorrea', 'Hisopado de garganta (NAAT)'],
          ['Clamidia', 'Hisopado de garganta (NAAT)'],
          ['Sífilis', 'Análisis de sangre (RPR/VDRL con confirmación)'],
          ['Herpes', 'Hisopado PCR de una úlcera activa'],
          ['VPH (HPV)', 'Evaluación clínica; no hay un cribado bucal rutinario aprobado'],
          ['VIH', 'Prueba Ag/Ab de 4.ª generación, en el momento adecuado según la exposición'],
          ['Hepatitis B', 'HBsAg, anti-HBs y anti-HBc según se necesite'],
          ['Hepatitis A', 'Pruebas si se sospecha infección'],
        ],
      },
      note: {
        tone: 'info',
        title: 'Importante',
        text: 'Di al médico qué tipo de exposición fue: una prueba de orina o un hisopado genital por sí solos no descartan una infección de garganta.',
      },
    },
    {
      title: 'Mitos frecuentes',
      table: {
        headers: ['Creencia', 'Realidad'],
        rows: [
          ['El sexo oral no transmite infecciones', 'Falso: puede transmitir varias'],
          ['Sin síntomas no hay infección', 'Falso'],
          ['Enjuagarse la boca después evita la infección', 'Ninguna evidencia lo demuestra'],
          ['El VIH se transmite fácilmente por el sexo oral', 'Falso: la probabilidad es muy baja'],
          [
            'Los preservativos protegen al 100 % contra todo',
            'Falso: algunas infecciones se transmiten por la piel no cubierta',
          ],
          ['No se puede tener gonorrea en la garganta', 'Falso'],
        ],
      },
    },
  ],
  searchKeywords:
    'sexo oral felación cunnilingus anilingus dolor de garganta barrera bucal cuadrado de látex ITS VPH HPV VIH',
};
