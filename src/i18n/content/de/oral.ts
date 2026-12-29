import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

export const oralSectionDe: GuideSection = {
  ...oralSection,
  kicker: 'Übertragungsweg',
  title: 'Oralverkehr und sexuell übertragbare Infektionen',
  shortLabel: 'Oralverkehr',
  summary:
    'Das Risiko hängt von der Art des Kontakts ab, davon, wo sich die Infektion befindet, von Geschwüren oder Verletzungen im Mund oder im Genitalbereich und von der verwendeten Schutzmethode.',
  paragraphs: [
    'Oralverkehr bedeutet, mit Mund oder Zunge die Genitalien oder den After einer anderen Person zu stimulieren.',
    'Auf diesem Weg kann eine Reihe sexuell übertragbarer Infektionen übertragen werden, vom Mund auf die Genitalien oder umgekehrt, auch wenn keine der beiden Personen deutliche Symptome hat.',
    'Oralverkehr ist nicht risikofrei, und das Fehlen von Symptomen bedeutet nicht, dass keine Infektion vorliegt.',
  ],
  subsections: [
    {
      title: 'Infektionen, die übertragen werden können',
      bullets: [
        'Gonorrhoe: kann durch Oralverkehr mit einer infizierten Person den Rachen infizieren. Sie kann Halsschmerzen verursachen, aber die meisten Racheninfektionen verlaufen möglicherweise ohne Symptome.',
        'Syphilis: wird durch Kontakt mit einem Syphilis-Geschwür im Mund oder im Genitalbereich übertragen. Ein schmerzloses Geschwür kann im Mund, an den Lippen oder im Genitalbereich auftreten.',
        'Herpes (HSV-1 / HSV-2): wird durch direkten Kontakt mit infizierter Haut oder Schleimhäuten übertragen, auch ohne sichtbare Geschwüre. Lippenherpes kann auf die Genitalien übergehen und umgekehrt.',
        'HPV: wird durch direkten Haut- oder Schleimhautkontakt übertragen. Einige Typen verursachen Warzen; einige Hochrisikotypen werden mit Mund- und Rachenkrebs, einschließlich der Mandeln, in Verbindung gebracht.',
        'Chlamydien: können nach Oralverkehr den Rachen infizieren. Sie verursachen oft keine deutlichen Symptome und können vom Rachen auf die Genitalien übergehen.',
        'HIV: Die Wahrscheinlichkeit einer Übertragung durch Oralverkehr ist im Vergleich zu Anal- oder Vaginalverkehr sehr gering, und dies ist kein häufiger Übertragungsweg. Gering bedeutet nicht unmöglich.',
      ],
    },
    {
      title: 'Weitere Infektionen im Zusammenhang mit Oral-Anal-Verkehr',
      paragraphs: ['Oral-Anal-Kontakt (Anilingus) kann außerdem übertragen:'],
      table: {
        headers: ['Infektion', 'Wie sie übertragen wird'],
        rows: [
          ['Hepatitis A', 'Verunreinigung mit Fäkalien'],
          ['Hepatitis B', 'Körperflüssigkeiten und sexueller Kontakt'],
          ['Shigella', 'Verunreinigung mit Fäkalien'],
          ['Salmonella', 'Verunreinigung mit Fäkalien'],
          ['Giardia (Parasit)', 'Verunreinigung mit Fäkalien'],
          ['E. coli', 'Einige Stämme, durch Verunreinigung mit Fäkalien'],
        ],
      },
    },
    {
      title: 'Unterscheidet sich das Risiko je nach Praktik?',
      paragraphs: ['Nicht jede Infektion ist bei jeder Praktik gleich wahrscheinlich.'],
      table: {
        headers: ['Praktik', 'Mögliche Infektionen'],
        rows: [
          ['Mund am Penis (Fellatio)', 'Gonorrhoe, Chlamydien, Syphilis, Herpes, HPV'],
          ['Mund an der Vagina (Cunnilingus)', 'Herpes, Syphilis, HPV, Gonorrhoe'],
          ['Mund am After (Anilingus)', 'Hepatitis A und B, Parasiten, Darmbakterien'],
        ],
      },
    },
    {
      title: 'Symptome, auf die man achten sollte',
      paragraphs: ['Nach einer Exposition können einige Symptome auftreten, darunter:'],
      bullets: [
        'Anhaltende oder wiederkehrende Halsschmerzen.',
        'Geschwüre oder Bläschen im Mund oder um die Lippen.',
        'Ungewöhnliche Flecken oder Veränderungen im Mund.',
        'Geschwollene Lymphknoten am Hals.',
        'Ungewöhnlicher Ausfluss aus den Genitalien.',
        'Geschwüre oder Warzen im Genitalbereich.',
        'Ein unerklärter Hautausschlag.',
      ],
      note: {
        tone: 'note',
        title: 'Hinweis',
        text: 'Das Fehlen von Symptomen schließt eine Infektion nicht aus, und Symptome allein können keine Infektion diagnostizieren.',
      },
    },
    {
      title: 'Wie man das Risiko senken kann',
      bullets: [
        'Kondome: Ihre Verwendung beim Oralverkehr am Penis senkt die Wahrscheinlichkeit, viele Infektionen zu übertragen.',
        'Kofferdam (Dental Dam): ein dünnes Latex- oder Silikontuch, das beim Oral-Vaginal- oder Oral-Anal-Verkehr verwendet wird, um direkten Kontakt zu verringern.',
        'Impfungen: Lassen Sie sich entsprechend der medizinischen Empfehlung gegen Hepatitis B und HPV impfen.',
        'Tests: Lassen Sie Tests durchführen, die zur Art der Exposition passen, einschließlich eines Rachenabstrichs, wenn Gonorrhoe oder Chlamydien vermutet werden.',
        'Es ist am besten, auf Oralverkehr zu verzichten, solange Geschwüre, Bläschen oder Blutungen im Mund oder im Genitalbereich bestehen, bis eine Ärztin oder ein Arzt dies untersucht hat.',
      ],
    },
    {
      title: 'Welche Tests nach einer Exposition?',
      table: {
        headers: ['Infektion', 'Test'],
        rows: [
          ['Gonorrhoe', 'Rachenabstrich (NAAT)'],
          ['Chlamydien', 'Rachenabstrich (NAAT)'],
          ['Syphilis', 'Bluttest (RPR/VDRL mit Bestätigung)'],
          ['Herpes', 'PCR-Abstrich eines aktiven Geschwürs'],
          ['HPV', 'Klinische Abklärung; kein zugelassenes routinemäßiges Mund-Screening'],
          ['HIV', 'Antigen-/Antikörpertest der 4. Generation, zeitlich auf die Exposition abgestimmt'],
          ['Hepatitis B', 'HBsAg, Anti-HBs und Anti-HBc nach Bedarf'],
          ['Hepatitis A', 'Tests, wenn eine Infektion vermutet wird'],
        ],
      },
      note: {
        tone: 'info',
        title: 'Wichtig',
        text: 'Sagen Sie der Ärztin oder dem Arzt, um welche Art von Exposition es sich handelte: Ein Urintest oder Genitalabstrich allein schließt eine Racheninfektion nicht aus.',
      },
    },
    {
      title: 'Verbreitete Mythen',
      table: {
        headers: ['Annahme', 'Tatsache'],
        rows: [
          ['Oralverkehr überträgt keine Infektionen', 'Falsch: Er kann mehrere übertragen'],
          ['Keine Symptome bedeuten keine Infektion', 'Falsch'],
          ['Den Mund danach auszuspülen verhindert eine Infektion', 'Es gibt keinen Beleg dafür, dass dies wirkt'],
          ['HIV wird leicht durch Oralverkehr übertragen', 'Falsch: Die Wahrscheinlichkeit ist sehr gering'],
          ['Kondome schützen zu 100 % vor allem', 'Falsch: Einige Infektionen werden durch unbedeckte Haut übertragen'],
          ['Man kann keine Gonorrhoe im Rachen bekommen', 'Falsch'],
        ],
      },
    },
  ],
  searchKeywords:
    'oralverkehr fellatio cunnilingus anilingus halsschmerzen kofferdam dental dam sti hpv hiv',
};
