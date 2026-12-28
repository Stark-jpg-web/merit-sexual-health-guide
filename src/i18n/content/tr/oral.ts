import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

type Sub = NonNullable<GuideSection['subsections']>[number];
const table = (headers: string[], rows: string) => ({
  headers,
  rows: rows.split(';').map((r) => r.split('|')),
});
const subs: Sub[] = [
  {
    title: 'Bulaşabilen enfeksiyonlar',
    bullets: [
      'Gonore: enfekte bir kişiyle oral seks sırasında boğaza bulaşabilir. Boğaz ağrısına yol açabilir, ancak boğaz enfeksiyonlarının çoğu belirtisiz seyredebilir.',
      'Sifiliz: ağız veya cinsel organlardaki sifiliz yarasına temasla bulaşır. Ağızda, dudaklarda veya cinsel organlarda ağrısız bir yara görülebilir.',
      'Herpes (HSV-1 / HSV-2): görünür yara olmasa bile enfekte deri veya mukozayla doğrudan temasla bulaşır. Oral herpes cinsel organlara, genital herpes de ağza bulaşabilir.',
      'HPV: doğrudan deri veya mukoza temasıyla bulaşır. Bazı tipler siğil yapar; bazı yüksek riskli tipler bademcikler dahil ağız ve boğaz kanserleriyle ilişkilidir.',
      'Klamidya: oral seksten sonra boğazı enfekte edebilir. Çoğu zaman belirgin belirti vermez ve boğazdan cinsel organlara geçebilir.',
      'HIV: oral seksle bulaş olasılığı anal veya vajinal sekse göre çok düşüktür ve yaygın bir bulaş yolu değildir. Düşük olması imkânsız olduğu anlamına gelmez.',
    ],
  },
  {
    title: 'Oral-anal seksle ilişkili diğer enfeksiyonlar',
    paragraphs: ['Ağız-anüs teması (anilingus) şunları da bulaştırabilir:'],
    table: table(
      ['Enfeksiyon', 'Nasıl bulaşır'],
      'Hepatit A|Dışkıyla kirlenme;Hepatit B|Vücut sıvıları ve cinsel temas;Shigella|Dışkıyla kirlenme;Salmonella|Dışkıyla kirlenme;Giardia (parazit)|Dışkıyla kirlenme;E. coli|Bazı suşlar, dışkıyla kirlenme yoluyla',
    ),
  },
  {
    title: 'Risk uygulamaya göre değişir mi?',
    paragraphs: ['Her enfeksiyon her uygulamada aynı olasılıkla bulaşmaz.'],
    table: table(
      ['Uygulama', 'Olası enfeksiyonlar'],
      'Ağız-penis (fellatio)|Gonore, klamidya, sifiliz, herpes, HPV;Ağız-vajina (cunnilingus)|Herpes, sifiliz, HPV, gonore;Ağız-anüs (anilingus)|Hepatit A ve B, parazitler, bağırsak bakterileri',
    ),
  },
  {
    title: 'Dikkat edilmesi gereken belirtiler',
    paragraphs: ['Temastan sonra bazı belirtiler görülebilir; bunlar arasında:'],
    bullets: [
      'Sürekli veya tekrarlayan boğaz ağrısı.',
      'Ağız içinde veya dudak çevresinde yaralar ya da uçuklar.',
      'Ağızda olağandışı lekeler veya değişiklikler.',
      'Boyunda şişmiş lenf bezleri.',
      'Olağandışı genital akıntı.',
      'Genital yaralar veya siğiller.',
      'Açıklanamayan bir deri döküntüsü.',
    ],
    note: {
      tone: 'note',
      title: 'Not',
      text: 'Belirti olmaması enfeksiyonu dışlamaz; yalnızca belirtilere bakarak hiçbir enfeksiyon teşhis edilemez.',
    },
  },
  {
    title: 'Risk nasıl azaltılır?',
    bullets: [
      'Prezervatif: penise oral sekste prezervatif kullanmak birçok enfeksiyonun bulaşma olasılığını azaltır.',
      'Dental dam: oral-vajinal veya oral-anal sekste doğrudan teması azaltmak için kullanılan ince lateks veya silikon örtü.',
      'Aşılar: tıbbi önerilere göre hepatit B ve HPV aşısı olun.',
      'Test: maruziyet türüne uygun testleri yapın; gonore veya klamidyadan şüpheleniliyorsa boğaz sürüntüsü de alın.',
      'Ağızda veya cinsel organlarda yara, uçuk veya kanama varken doktor değerlendirene kadar oral seksten kaçınmak en iyisidir.',
    ],
  },
  {
    title: 'Temastan sonra hangi testler?',
    table: table(
      ['Enfeksiyon', 'Test'],
      'Gonore|Boğaz sürüntüsü (NAAT);Klamidya|Boğaz sürüntüsü (NAAT);Sifiliz|Kan testi (doğrulamalı RPR/VDRL);Herpes|Aktif yaradan PCR sürüntüsü;HPV|Klinik değerlendirme; onaylı rutin ağız taraması yok;HIV|Temasa göre zamanlanan 4. nesil Ag/Ab testi;Hepatit B|Gerektiğinde HBsAg, anti-HBs ve anti-HBc;Hepatit A|Enfeksiyondan şüphelenilirse testler',
    ),
    note: {
      tone: 'info',
      title: 'Önemli',
      text: 'Doktora maruziyetin türünü söyleyin: yalnızca idrar testi veya genital sürüntü boğaz enfeksiyonunu dışlamaz.',
    },
  },
  {
    title: 'Yaygın yanlış inanışlar',
    table: table(
      ['İnanış', 'Gerçek'],
      'Oral seks enfeksiyon bulaştırmaz|Yanlış: birkaç enfeksiyonu bulaştırabilir;Belirti yoksa enfeksiyon yoktur|Yanlış;Sonrasında ağzı çalkalamak enfeksiyonu önler|Bunu kanıtlayan bir bulgu yok;HIV oral seksle kolayca bulaşır|Yanlış: olasılık çok düşük;Prezervatif her şeye %100 korur|Yanlış: bazı enfeksiyonlar açık deriden bulaşır;Boğazda gonore olmaz|Yanlış',
    ),
  },
];

export const oralSectionTr: GuideSection = {
  ...oralSection,
  kicker: 'Bulaş yolu',
  title: 'Oral seks ve cinsel yolla bulaşan enfeksiyonlar',
  shortLabel: 'Oral seks',
  summary:
    'Risk; temasın türüne, enfeksiyonun bulunduğu yere, ağızda veya cinsel organlarda yara ya da kesik olup olmamasına ve kullanılan korunmaya bağlıdır.',
  paragraphs: [
    'Oral seks, bir başkasının cinsel organlarını veya anüsünü ağız ya da dille uyarmaktır.',
    'Birçok CYBE bu yolla, ağızdan cinsel organlara veya tersine bulaşabilir; iki kişide de belirgin belirti olmasa bile.',
    'Oral seks risksiz değildir; belirti olmaması enfeksiyon olmadığı anlamına gelmez.',
  ],
  subsections: subs,
  searchKeywords:
    'oral seks fellatio cunnilingus anilingus boğaz ağrısı dental dam CYBE HPV HIV',
};
