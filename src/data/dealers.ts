// Official representatives: veon/client.json → company.contacts.phones (note «Офіційний представник…»)
// and the cards of the «Офіси продажу» page (veon/research/1b/h-offices.txt). Region is taken from the address.
// Бричани and Заставна have no valid number in the data: phone is null, the card points to the hotline.

export interface Dealer {
  city: string;
  address: string;
  phone: string | null; // E.164, +380…
  region: string;       // key of REGIONS
  photo?: string;       // img manifest name (shop-NN), showroom photo from the card
  office?: boolean;     // the central office
}

export const REGIONS: { key: string; name: string }[] = [
  { key: "khm", name: "Хмельницька" },
  { key: "zak", name: "Закарпатська" },
  { key: "lviv", name: "Львів і область" },
  { key: "chv", name: "Чернівецька" },
  { key: "kyiv", name: "Київ" },
  { key: "ter", name: "Тернопільська" },
  { key: "if", name: "Івано-Франківська" },
  { key: "vin", name: "Вінницька" },
  { key: "vol", name: "Волинська" },
  { key: "zht", name: "Житомирська" },
  { key: "ode", name: "Одеська" },
  { key: "riv", name: "Рівненська" },
  { key: "khe", name: "Херсонська" },
  { key: "md", name: "Молдова" },
];

// Regions where the site's own filter lists an oblast but there are no cards: shown as an empty state.
export const EMPTY_REGIONS: { key: string; name: string }[] = [
  { key: "cherk", name: "Черкаська" },
  { key: "chrn", name: "Чернігівська" },
  { key: "dnp", name: "Дніпропетровська" },
  { key: "don", name: "Донецька" },
  { key: "kir", name: "Кіровоградська" },
  { key: "kyivobl", name: "Київська область" },
  { key: "lug", name: "Луганська" },
  { key: "myk", name: "Миколаївська" },
  { key: "pol", name: "Полтавська" },
  { key: "sum", name: "Сумська" },
  { key: "khar", name: "Харківська" },
  { key: "zap", name: "Запорізька" },
];

export const DEALERS: Dealer[] = [
  { city: "Кам'янець-Подільський", address: "Центральний офіс, вул. Князів Коріатовичів, 21", phone: "+380800331789", region: "khm", photo: "shop-16", office: true },
  { city: "Хмельницький", address: "вул. Шевченка, 6", phone: "+380673844633", region: "khm", photo: "shop-25" },
  { city: "Хмельницький", address: "вул. Заричанська, 18", phone: "+380675500505", region: "khm" },
  { city: "Дунаївці", address: "вул. Шевченка, 59/1", phone: "+380733848292", region: "khm" },

  { city: "Мукачево", address: "вул. Лавківська, 1К", phone: "+380669906800", region: "zak", photo: "shop-36" },
  { city: "Хуст", address: "вул. Свободи, 2", phone: "+380671969692", region: "zak", photo: "shop-37" },
  { city: "Виноградів", address: "вул. Комунальна, 17", phone: "+380983772494", region: "zak", photo: "shop-31" },
  { city: "Тячів", address: "вул. Польова, 3", phone: "+380967322021", region: "zak", photo: "shop-32" },
  { city: "Тячів", address: "вул. Кошута, 3", phone: "+380987728925", region: "zak" },
  { city: "Сокирниця", address: "вул. Центральна, б/н", phone: "+380673100906", region: "zak", photo: "shop-30" },
  { city: "Біла Церква", address: "вул. Київська, 4, Закарпатська обл.", phone: "+380977916911", region: "zak" },
  { city: "Тересва", address: "смт Тересва, вул. Вакарова, 2", phone: "+380979004990", region: "zak" },
  { city: "Залужжя", address: "с. Залужжя, вул. Цібере, 2б", phone: "+380992525774", region: "zak" },
  { city: "Дубове", address: "с. Дубове, вул. Довга, 142/2", phone: "+380967322020", region: "zak" },

  { city: "Львів", address: "вул. Дж. Вашингтона, 5а", phone: "+380676078400", region: "lviv", photo: "shop-20" },
  { city: "Львів", address: "вул. Липинського, 28", phone: "+380673708009", region: "lviv", photo: "shop-21" },
  { city: "Львів", address: "вул. Кирила Трильовського, 23", phone: "+380675884842", region: "lviv" },
  { city: "Львів", address: "ФОП Покосинський Ю. М.", phone: "+380676722560", region: "lviv", photo: "shop-22" },
  { city: "Львів", address: "вул. Кульпарківська, 232", phone: "+380677786948", region: "lviv" },
  { city: "Новояворівськ", address: "вул. Степана Бандери, 17", phone: "+380975014403", region: "lviv", photo: "shop-23" },

  { city: "Чернівці", address: "вул. 1 Приміська, 3", phone: "+380952183348", region: "chv" },
  { city: "Чернівці", address: "вул. Руська, 209", phone: "+380504344613", region: "chv", photo: "shop-28" },
  { city: "Чернівці", address: "вул. Головна, 55", phone: "+380673737631", region: "chv" },
  { city: "Берегомет", address: "вул. Центральна, 93", phone: "+380501776850", region: "chv", photo: "shop-33" },
  { city: "Заставна", address: "вул. Незалежності, 20А", phone: null, region: "chv" },

  { city: "Київ", address: "бульвар Вацлава Гавела, 6", phone: "+380671237755", region: "kyiv", photo: "shop-18" },
  { city: "Київ", address: "вул. Братиславська, 6, офіс 4", phone: "+380952716700", region: "kyiv", photo: "shop-19" },

  { city: "Підволочиськ", address: "вул. Зелена, 1", phone: "+380683710241", region: "ter", photo: "shop-27" },
  { city: "Чортків", address: "ФОП Колотило Н. Т.", phone: "+380965709402", region: "ter" },

  { city: "Івано-Франківськ", address: "вул. Бельведерська, 47", phone: "+380957609465", region: "if", photo: "shop-35" },
  { city: "Коломия", address: "бульвар Лесі Українки, 6", phone: "+380980333875", region: "if", photo: "shop-34" },

  { city: "Вінниця", address: "проспект Коцюбинського, 70", phone: "+380931618168", region: "vin", photo: "shop-17" },
  { city: "Луцьк", address: "вул. Задворецька, 1А", phone: "+380504066886", region: "vol" },
  { city: "Житомир", address: "ФОП Томчук А. М.", phone: "+380673109696", region: "zht" },
  { city: "Одеса", address: "вул. Мала Арнаутська, 53", phone: "+380686025676", region: "ode", photo: "shop-24" },
  { city: "Рівне", address: "вул. Червонія, 18б", phone: "+380968087470", region: "riv" },
  { city: "Херсон", address: "вул. Молодіжна, 4", phone: "+380507700014", region: "khe", photo: "shop-26" },

  { city: "Бричани", address: "вул. Михай Еминеску, 1", phone: null, region: "md" },
];

/** «+380671237755» → «+38 067 123 77 55»; the hotline keeps its own format. */
export function formatPhone(e164: string): string {
  if (e164 === "+380800331789") return "0800-331-789";
  const d = e164.replace(/\D/g, "");
  const n = d.slice(2); // 0XXXXXXXXX
  return `+38 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6, 8)} ${n.slice(8, 10)}`;
}

export const count = (key: string) => DEALERS.filter((d) => d.region === key).length;
