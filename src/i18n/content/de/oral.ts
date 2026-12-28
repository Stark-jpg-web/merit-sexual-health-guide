import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

type Sub = NonNullable<GuideSection['subsections']>[number];
const table = (headers: string[], rows: string) => ({
  headers,
  rows: rows.split(';').map((r) => r.split('|')),
});
const subs: Sub[] = [
  {
    title: 'Infektionen, die übertragen werden können',
    bullets: [
      'Gonorrhoe: kann beim Oralsex mit einer infizierten Person den Rachen infizieren. Sie kann Halsschmerzen verursachen, doch die meisten Racheninfektionen verlaufen möglicherweise ohne Symptome.',
      'Syphilis: wird durch Kontakt mit einem Syphilisgeschwür im Mund oder an den Genitalien übertragen. Ein schmerzloses Geschwür kann im Mund, an den Lippen oder an den Genitalien auftreten.',
      'Herpes (HSV-1 / HSV-2): wird durch direkten Kontakt mit infizierter Haut oder Schleimhaut übertragen, auch ohne sichtbare Geschwüre. Lippenherpes kann auf die Genitalien übergehen und umgekehrt.',
      'HPV: wird durch direkten Haut- oder Schleimhautkontakt übertragen. Einige Typen verursachen Warzen; einige Hochrisikotypen stehen mit Krebs im Mund- und Rachenraum, auch an den Mandeln, in Verbindung.',
      'Chlamydien: können nach Oralsex den Rachen infizieren. Sie verursachen oft keine deutlichen Symptome und können vom Rachen auf die Genitalien übergehen.',
      'HIV: Die Wahrscheinlichkeit einer Übertragung durch Oralsex ist im Vergleich zu Anal- oder Vaginalsex sehr gering, und es ist kein häufiger Übertragungsweg. Gering bedeutet nicht unmöglich.',
    ],
  },
  {
    title: 'Weitere Infektionen bei oral-analem Sex',
    paragraphs: ['Oral-analer Kontakt (Anilingus) kann außerdem übertragen:'],
    table: table(
      ['Infektion', 'Übertragungsweg'],
      'Hepatitis A|Fäkale Kontamination;Hepatitis B|Körperflüssigkeiten und sexueller Kontakt;Shigella|Fäkale Kontamination;Salmonellen|Fäkale Kontamination;Giardia (Parasit)|Fäkale Kontamination;E. coli|Einige Stämme, durch fäkale Kontamination',
    ),
  },
  {
    title: 'Unterscheidet sich das Risiko je nach Praxis?',
    paragraphs: ['Nicht jede Infektion ist bei jeder Praxis gleich wahrscheinlich.'],
    table: table(
      ['Praxis', 'Mögliche Infektionen'],
      'Mund an Penis (Fellatio)|Gonorrhoe, Chlamydien, Syphilis, Herpes, HPV;Mund an Vagina (Cunnilingus)|Herpes, Syphilis, HPV, Gonorrhoe;Mund an Anus (Anilingus)|Hepatitis A und B, Parasiten, Darmbakterien',
    ),
  },
  {
    title: 'Symptome, auf die man achten sollte',
    paragraphs: ['Nach einer Exposition können einige Symptome auftreten, darunter:'],
    bullets: [
      'Anhaltende oder wiederkehrende Halsschmerzen.',
      'Geschwüre oder Bläschen im Mund oder um die Lippen.',
      'Ungewöhnliche Flecken oder Veränderungen im Mund.',
      'Geschwollene Lymphknoten am Hals.',
      'Ungewöhnlicher genitaler Ausfluss.',
      'Geschwüre oder Warzen im Genitalbereich.',
      'Ein unerklärter Hautausschlag.',
    ],
    note: {
      tone: 'note',
      title: 'Hinweis',
      text: 'Das Fehlen von Symptomen schließt eine Infektion nicht aus, und allein anhand von Symptomen lässt sich keine Infektion diagnostizieren.',
    },
  },
  {
    title: 'So senken Sie das Risiko',
    bullets: [
      'Kondome: Ein Kondom beim Oralsex an einem Penis senkt die Wahrscheinlichkeit, viele Infektionen zu übertragen.',
      'Lecktuch (Dental Dam): eine dünne Latex- oder Silikonfolie beim oral-vaginalen oder oral-analen Sex, um direkten Kontakt zu verringern.',
      'Impfungen: Lassen Sie sich gegen Hepatitis B und HPV impfen, wie medizinisch empfohlen.',
      'Tests: Machen Sie die zum Expositionsrisiko passenden Tests, einschließlich eines Rachenabstrichs bei Verdacht auf Gonorrhoe oder Chlamydien.',
      'Am besten verzichten Sie auf Oralsex, solange Geschwüre, Bläschen oder Blutungen im Mund oder an den Genitalien bestehen, bis dies ärztlich abgeklärt ist.',
    ],
  },
  {
    title: 'Welche Tests nach einer Exposition?',
    table: table(
      ['Infektion', 'Test'],
      'Gonorrhoe|Rachenabstrich (NAAT);Chlamydien|Rachenabstrich (NAAT);Syphilis|Bluttest (RPR/VDRL mit Bestätigung);Herpes|PCR-Abstrich eines aktiven Geschwürs;HPV|Klinische Beurteilung; kein zugelassenes routinemäßiges Mundscreening;HIV|Ag/Ab-Test der 4. Generation, zeitlich zur Exposition;Hepatitis B|HBsAg, Anti-HBs und Anti-HBc nach Bedarf;Hepatitis A|Tests bei Verdacht auf Infektion',
    ),
    note: {
      tone: 'info',
      title: 'Wichtig',
      text: 'Teilen Sie dem Arzt mit, um welche Art von Exposition es ging: Ein Urintest oder ein Genitalabstrich allein schließt eine Racheninfektion nicht aus.',
    },
  },
  {
    title: 'Häufige Irrtümer',
    table: table(
      ['Annahme', 'Tatsache'],
      'Oralsex überträgt keine Infektionen|Falsch: Er kann mehrere übertragen;Keine Symptome bedeuten keine Infektion|Falsch;Mundspülen danach verhindert eine Infektion|Dafür gibt es keine Belege;HIV wird durch Oralsex leicht übertragen|Falsch: Die Wahrscheinlichkeit ist sehr gering;Kondome schützen zu 100 % vor allem|Falsch: Einige Infektionen gehen über unbedeckte Haut;Man kann keine Gonorrhoe im Rachen bekommen|Falsch',
    ),
  },
];

export const oralSectionDe: GuideSection = {
  ...oralSection,
  kicker: 'Übertragungsweg',
  title: 'Oralsex und sexuell übertragbare Infektionen',
  shortLabel: 'Oralsex',
  summary:
    'Das Risiko hängt von der Art des Kontakts, dem Ort der Infektion, Geschwüren oder Verletzungen im Mund oder an den Genitalien und dem verwendeten Schutz ab.',
  paragraphs: [
    'Oralsex bedeutet, mit Mund oder Zunge die Genitalien oder den After einer anderen Person zu stimulieren.',
    'Verschiedene sexuell übertragbare Infektionen können so weitergegeben werden, vom Mund auf die Genitalien oder umgekehrt, selbst wenn keine der beiden Personen deutliche Symptome hat.',
    'Oralsex ist nicht risikofrei, und keine Symptome zu haben bedeutet nicht, dass keine Infektion vorliegt.',
  ],
  subsections: subs,
  searchKeywords:
    'oralsex fellatio cunnilingus anilingus halsschmerzen lecktuch STI HPV HIV',
};
