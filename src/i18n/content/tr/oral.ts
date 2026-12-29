import type { GuideSection } from '../../../data/types';
import { oralSection } from '../../../data/sections/oral';

export const oralSectionTr: GuideSection = {
  ...oralSection,
  kicker: 'Bulaşma yolu',
  title: 'Oral seks ve cinsel yolla bulaşan enfeksiyonlar',
  shortLabel: 'Oral seks',
  summary:
    'Risk; temasın türüne, enfeksiyonun nerede olduğuna, ağızda veya genital bölgede yara ya da kesik bulunmasına ve kullanılan korunma yöntemine bağlıdır.',
  paragraphs: [
    'Oral seks, ağız veya dil kullanılarak başka bir kişinin genital bölgesinin ya da makatının uyarılması demektir.',
    'Bu yolla bir dizi cinsel yolla bulaşan enfeksiyon ağızdan genital bölgeye veya tersi yönde bulaşabilir; iki kişide de belirgin belirti olmasa bile.',
    'Oral seks risksiz değildir ve belirti olmaması, enfeksiyon olmadığı anlamına gelmez.',
  ],
  subsections: [
    {
      title: 'Bulaşabilen enfeksiyonlar',
      bullets: [
        'Gonore: enfekte bir kişiyle oral seks yoluyla boğazı enfekte edebilir. Boğaz ağrısına yol açabilir, ancak boğaz enfeksiyonlarının çoğunda belirti olmayabilir.',
        'Sifiliz: ağızdaki veya genital bölgedeki bir sifiliz yarasıyla temas yoluyla bulaşır. Ağızda, dudaklarda veya genital bölgede ağrısız bir yara çıkabilir.',
        'Herpes (HSV-1 / HSV-2): görünür yara olmasa bile enfekte deriyle veya mukozayla doğrudan temas yoluyla bulaşır. Ağız herpesi genital bölgeye, genital herpes de ağza geçebilir.',
        'HPV: deriyle veya mukozayla doğrudan temas yoluyla bulaşır. Bazı tipler siğile yol açar; bazı yüksek riskli tipler, bademcikler dahil ağız ve boğaz kanserleriyle ilişkilidir.',
        'Klamidya: oral seksten sonra boğazı enfekte edebilir. Çoğu zaman belirgin belirti vermez ve boğazdan genital bölgeye geçebilir.',
        'HIV: oral seks yoluyla bulaşma olasılığı anal veya vajinal sekse kıyasla çok düşüktür ve bu yaygın bir bulaşma yolu değildir. Düşük olması, imkânsız olduğu anlamına gelmez.',
      ],
    },
    {
      title: 'Oral-anal seksle ilişkili diğer enfeksiyonlar',
      paragraphs: ['Oral-anal temas (anilingus) ayrıca şunları bulaştırabilir:'],
      table: {
        headers: ['Enfeksiyon', 'Nasıl bulaşır'],
        rows: [
          ['Hepatit A', 'Dışkı bulaşması'],
          ['Hepatit B', 'Vücut sıvıları ve cinsel temas'],
          ['Shigella', 'Dışkı bulaşması'],
          ['Salmonella', 'Dışkı bulaşması'],
          ['Giardia (parazit)', 'Dışkı bulaşması'],
          ['E. coli', 'Bazı suşlar, dışkı bulaşması yoluyla'],
        ],
      },
    },
    {
      title: 'Risk, uygulamaya göre değişir mi?',
      paragraphs: ['Her enfeksiyon her uygulamada aynı olasılıkla bulaşmaz.'],
      table: {
        headers: ['Uygulama', 'Olası enfeksiyonlar'],
        rows: [
          ['Ağız-penis (fellatio)', 'Gonore, klamidya, sifiliz, herpes, HPV'],
          ['Ağız-vajina (cunnilingus)', 'Herpes, sifiliz, HPV, gonore'],
          ['Ağız-makat (anilingus)', 'Hepatit A ve B, parazitler, bağırsak bakterileri'],
        ],
      },
    },
    {
      title: 'Dikkat edilmesi gereken belirtiler',
      paragraphs: ['Maruz kalmadan sonra bazı belirtiler ortaya çıkabilir; bunlar arasında:'],
      bullets: [
        'Sürekli veya tekrarlayan boğaz ağrısı.',
        'Ağızda veya dudak çevresinde yaralar ya da su toplamaları.',
        'Ağızda olağandışı lekeler veya değişiklikler.',
        'Boyunda şişmiş lenf düğümleri.',
        'Genital bölgede olağandışı akıntı.',
        'Genital bölgede yaralar veya siğiller.',
        'Açıklanamayan bir deri döküntüsü.',
      ],
      note: {
        tone: 'note',
        title: 'Not',
        text: 'Belirti olmaması enfeksiyonu dışlamaz ve belirtiler tek başına hiçbir enfeksiyonun tanısını koyduramaz.',
      },
    },
    {
      title: 'Risk nasıl azaltılır?',
      bullets: [
        'Prezervatif: penise oral seks sırasında prezervatif kullanmak, birçok enfeksiyonun bulaşma olasılığını azaltır.',
        'Dental dam: oral-vajinal veya oral-anal seks sırasında doğrudan teması azaltmak için kullanılan ince lateks veya silikon bariyer.',
        'Aşılar: tıbbi öneriye göre hepatit B ve HPV aşılarını yaptırın.',
        'Testler: maruz kalma türüne uygun testler yaptırın; gonore veya klamidyadan şüpheleniliyorsa boğaz sürüntüsü de dahil.',
        'Ağızda veya genital bölgede yara, su toplaması ya da kanama varken, bir hekim kontrol edene kadar oral seksten kaçınmak en iyisidir.',
      ],
    },
    {
      title: 'Maruz kalmadan sonra hangi testler?',
      table: {
        headers: ['Enfeksiyon', 'Test'],
        rows: [
          ['Gonore', 'Boğaz sürüntüsü (NAAT)'],
          ['Klamidya', 'Boğaz sürüntüsü (NAAT)'],
          ['Sifiliz', 'Kan testi (doğrulamalı RPR/VDRL)'],
          ['Herpes', 'Etkin yaradan PCR sürüntüsü'],
          ['HPV', 'Klinik değerlendirme; onaylanmış rutin ağız taraması yok'],
          ['HIV', 'Maruz kalma zamanına göre planlanan 4. nesil antijen/antikor testi'],
          ['Hepatit B', 'Gerektiğinde HBsAg, anti-HBs ve anti-HBc'],
          ['Hepatit A', 'Enfeksiyondan şüpheleniliyorsa testler'],
        ],
      },
      note: {
        tone: 'info',
        title: 'Önemli',
        text: 'Hekime ne tür bir maruz kalma olduğunu söyleyin: tek başına idrar testi veya genital sürüntü, boğaz enfeksiyonunu dışlamaz.',
      },
    },
    {
      title: 'Yaygın yanlış inanışlar',
      table: {
        headers: ['İnanış', 'Gerçek'],
        rows: [
          ['Oral seks enfeksiyon bulaştırmaz', 'Yanlış: birkaçını bulaştırabilir'],
          ['Belirti olmaması enfeksiyon olmadığı anlamına gelir', 'Yanlış'],
          ['Sonrasında ağzı çalkalamak enfeksiyonu önler', 'Bunun işe yaradığını gösteren kanıt yok'],
          ['HIV oral seksle kolayca bulaşır', 'Yanlış: olasılık çok düşüktür'],
          ['Prezervatif her şeye karşı %100 korur', 'Yanlış: bazı enfeksiyonlar örtülmeyen deriden bulaşır'],
          ['Boğazda gonore olamaz', 'Yanlış'],
        ],
      },
    },
  ],
  searchKeywords:
    'oral seks fellatio cunnilingus anilingus boğaz ağrısı dental dam cybe hpv hiv',
};
