// Facts only from veon/client.json and audit/notes/site-structure.md (addresses: reference list, 2021–2022 catalogue).

export const contacts = {
  phoneDisplay: "097 372 17 17",
  phoneHref: "tel:+380973721717",
  email: "ideastudio.zt.ua@gmail.com",
  address: "вул. Домбровського, 28, Житомир, 10003",
  legalName: "ПП «Рекламно виробниче агенство «Ідея-Студія»",
} as const;

export const mailto = (subject: string): string =>
  `mailto:${contacts.email}?subject=${encodeURIComponent(subject)}`;

export interface Station { place: string; side?: string; km?: string; }
export interface Direction {
  id: string;
  name: string;
  route: string;
  subject: string;
  stations: Station[];
}

export const directions: Direction[] = [
  {
    id: "dir-misto",
    name: "Місто",
    route: "Житомир, вулиці міста",
    subject: "Вільні площини: Житомир (місто)",
    stations: [
      { place: "майдан Смолянський, 7" },
      { place: "вул. Чуднівська, 137", side: "сторони А і В" },
      { place: "вул. Князів Острозьких, 110", side: "сторони А і В" },
      { place: "вул. Князів Острозьких, 131", side: "сторони А і В" },
      { place: "вул. С. Параджанова, 62", side: "сторона А" },
      { place: "вул. Східна, 80", side: "сторона В" },
    ],
  },
  {
    id: "dir-kyiv",
    name: "Траса на Київ",
    route: "Траса Житомир – Київ",
    subject: "Вільні площини: траса Житомир – Київ",
    stations: [
      { place: "Коростишівська кільцева", km: "101 км" },
      { place: "Коростишівська кільцева", km: "112 км" },
      { place: "АЗС SOCAR" },
      { place: "АЗС Brent Oil, с. Глибочиця" },
      { place: "Seven Sky" },
    ],
  },
  {
    id: "dir-rivne",
    name: "Траса на Рівне",
    route: "Траса Житомир – Рівне",
    subject: "Вільні площини: траса Житомир – Рівне",
    stations: [
      { place: "с. Романівка", km: "213 км" },
      { place: "Новоград-Волинська кільцева", km: "223 км" },
      { place: "завод Церсаніт" },
      { place: "с. Веселе" },
      { place: "с. Березівка" },
    ],
  },
  {
    id: "dir-berdychiv",
    name: "Траса на Бердичів",
    route: "Траса Житомир – Бердичів",
    subject: "Вільні площини: траса Житомир – Бердичів",
    stations: [
      { place: "с. Зарічани, біля АТБ", side: "сторони А і В" },
    ],
  },
  {
    id: "dir-raion",
    name: "Черняхів і Хорошів",
    route: "Райцентри області",
    subject: "Вільні площини: Черняхів, Хорошів",
    stations: [
      { place: "Черняхів, вул. Коростенська" },
      { place: "Черняхів, вул. Житомирська" },
      { place: "Хорошів, вул. Древлянська, 26" },
    ],
  },
];

export const printHow = ["Цифровий друк", "Офсетний друк", "Широкоформатний друк", "Оперативна поліграфія"];
export const printWhat = ["Візитки", "Блокноти", "Наклейки", "Плакати", "Календарі", "Сувенірна продукція"];
