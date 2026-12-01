export interface ProgramItem {
  time: string;
  title: string;
}

export interface TicketTier {
  name: string;
  description: string;
  price: string;
}

export interface ContactPerson {
  role: string;
  name: string;
  email: string;
  phone: string;
}

export const PLES_DATA = {
  // Datum konání pro odpočet (pátek 19. února 2027, 19:00 otevření)
  eventDateISO: '2027-02-19T19:00:00+01:00',

  navLinks: [
    { label: 'O plese', href: '#o-plese' },
    { label: 'Program', href: '#program' },
    { label: 'Vstupenky', href: '#vstupenky' },
    { label: 'Kontakty', href: '#kontakty' },
  ],

  hero: {
    title: 'XXV. Reprezentační Ples 2027',
    subtitle: 'Univerzity Tomáše Bati',
  },

  about: {
    title: 'O plese',
    paragraphs: [
      'Srdečně Vás zveme na XXV. ročník Reprezentačního plesu Univerzity Tomáše Bati ve Zlíně, který se bude konat v pátek 19. února 2027.',
      'V tento večer se Kongresové centrum ve Zlíně zahalí Tajemstvím stříbrné noci a symbolicky oslavíme čtvrt století příběhů na UTB. Plesem vás provede známý český herec a moderátor Vladimír Polívka. Noc nám svými tóny zpříjemní kapela Frontmen a Prestige Symphony Orchestra.',
      'Reprezentační ples patří mezi nejvýznamnější společenské události univerzity. Každoročně spojuje studenty, zaměstnance, absolventy i hosty z řad veřejnosti a nabízí večer plný hudby, tance a slavnostní atmosféry.',
    ],
    instagramText: 'Aktuální dění a novinky najdete na našem',
    instagramUrl: 'https://www.instagram.com/plesutb/',
  },

  dresscode: {
    title: 'Dresscode',
    paragraphs: [
      'Dress code letošního ročníku se ponese v duchu elegance, noblesy a Tajemství stříbrné noci. Barevná paleta zahrnuje fialovou, stříbrnou a černou. Součástí letošního dress codu může být také maska, která podtrhuje tajemnou atmosféru. Můžete zvolit masku přes oči, polomasku i masku přes celý obličej, vítané jsou i masky na tyčce. Maska může být jemná i výraznější, podle vašeho vkusu.',
      'Dámy zveme k výběru večerní róby v jedné z uvedených barev, doplněné škraboškou a stříbrnými třpytivými šperky. Vhodné jsou jak dlouhé šaty, tak i kratší šaty pod kolena, doplněné elegantními společenskými botami.',
      'Gentlemanům doporučujeme černý nebo tmavý oblek, případně tmavší odstíny fialové, doplněné maskou a kravatou/motýlkem v rámci barevné palety. Slavnostní charakter večera podtrhnou manžetové knoflíčky a společenská pánská obuv.',
    ],
  },

  program: {
    title: 'Program',
    subtitle: 'Celým večerem Vás provede moderátor Vladimír Polívka.',
    items: [
      { time: '19:00', title: 'Otevření kongresového centra' },
      { time: '20:00', title: 'iDance studio Zlín' },
      { time: '20:07', title: 'Slavnostní zahájení' },
      { time: '20:15', title: 'Prestige Symphony Orchestra' },
      { time: '20:30', title: 'Začátek výdeje večeře (malý sál)' },
      { time: '20:45', title: 'Kapela FRONTMEN' },
      { time: '21:15', title: 'Prestige Symphony Orchestra' },
      { time: '22:00', title: 'Comedy Juggling s Michalem Třískou' },
      { time: '22:15', title: 'Kapela FRONTMEN' },
      { time: '23:00', title: 'Konec výdeje večeře' },
      { time: '23:05', title: 'Prestige Symphony Orchestra' },
      { time: '23:45', title: 'Losování hlavních cen' },
      { time: '00:00', title: 'Půlnoční překvapení' },
      { time: '00:10', title: 'Kapela FRONTMEN' },
      { time: '02:00', title: 'Ukončení plesu' },
    ] satisfies ProgramItem[],
  },

  tickets: {
    title: 'Vstupenky',
    studentInfo: {
      heading: 'Pro studující a zaměstnance UTB:',
      lines: [
        'Předprodej začíná 20. ledna 2027 v 9:00.',
        'Vstupenky bude možné zakoupit pouze prostřednictvím unikátního odkazu, který obdržíte na svůj univerzitní e-mail.',
      ],
    },
    publicInfo: {
      heading: 'Pro veřejnost:',
      text: 'Prodej vstupenek bude spuštěn 22. ledna 2027 v 9:00.',
    },
    whereToBuy: {
      heading: 'Kde lze vstupenky zakoupit?',
      text: 'Online: Přes aplikaci nebo na webu SMSticket.',
    },
    moreInfo: {
      heading: 'Bližší informace k předprodeji:',
      text: 'Pro bližší informace o předprodeji kontaktujte',
      contactName: 'Emu Kubíčkovou',
      contactEmail: 'kubickova@sutb.cz',
    },
    tiers: [
      {
        name: 'Na stání',
        description: '(možnost sezení na volně dostupných sedačkách bez stolu a místenky)',
        price: '400 Kč',
      },
      {
        name: 'Na sezení bez večeře',
        description: '(zahrnuje místo k sezení pod hlavním podiem)',
        price: '650 Kč',
      },
      {
        name: 'Na sezení s večeří',
        description: '(Zahrnuje výběr hlavního jídla, předkrmu, dezertu a nápoje)',
        price: '990 Kč',
      },
    ] satisfies TicketTier[],
    buyUrl: 'https://www.smsticket.cz/',
    buyButtonLabel: 'Koupit vstupenky',
  },

  contacts: {
    title: 'Kontakty',
    topRow: [
      {
        role: 'Manažerka plesu',
        name: 'Bc. Ema Kubíčková',
        email: 'kubickova@sutb.cz',
        phone: '+420 778 489 420',
      },
      {
        role: 'Manažerka plesu',
        name: 'Bc. Karolína Korená',
        email: 'korena@sutb.cz',
        phone: '+420 737 148 498',
      },
      {
        role: 'Manažerka produkce',
        name: 'Kateřina Minaříková',
        email: 'minarikova@sutb.cz',
        phone: '+420 739 988 781',
      },
    ] satisfies ContactPerson[],
    bottomRow: [
      {
        role: 'Manažer sponzoringu',
        name: 'Patrik Kašpar',
        email: 'kaspar@sutb.cz',
        phone: '+420 739 116 111',
      },
      {
        role: 'Manažer propagace',
        name: 'Lukáš Pikula',
        email: 'pikula@sutb.cz',
        phone: '+420 732 329 201',
      },
    ] satisfies ContactPerson[],
  },
};