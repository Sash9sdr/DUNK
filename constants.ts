import { MenuSectionData } from './types';

export const SPECIAL_FOOD_MENU: MenuSectionData[] = [];


export const SPECIAL_BAR_MENU: MenuSectionData[] = [
  {
    id: 'special-cocktails',
    title: 'Special Bar',
    items: [
      {
        title: 'Grinch Gin Fizz',
        isHighlighted: true,
        image: 'https://s3.twcstorage.ru/85179b75-53e6e7d0-fc40-45c5-af31-5645db263308/%D0%9C%D0%B5%D0%BD%D1%8E/IMG_2501.PNG',
        description: 'Состав: джин, лимон, дыня.',
        price: 480,
        alcoholStrength: 'medium'
      },
      {
        title: 'Mandarin',
        isHighlighted: true,
        image: 'https://s3.twcstorage.ru/85179b75-53e6e7d0-fc40-45c5-af31-5645db263308/%D0%9C%D0%B5%D0%BD%D1%8E/IMG_2433.PNG',
        description: 'Состав: текила, мандариново-ванильный кордиал, цитрус, лайм.',
        price: 480,
        alcoholStrength: 'medium'
      },
      {
        title: 'Milk Punch',
        isHighlighted: true,
        image: 'https://s3.twcstorage.ru/85179b75-53e6e7d0-fc40-45c5-af31-5645db263308/%D0%9C%D0%B5%D0%BD%D1%8E/IMG_2423.PNG',
        description: 'Состав: ром, смородина, ананас, пряный чай.',
        price: 480,
        alcoholStrength: 'medium'
      }
    ]
  }
];

export const KITCHEN_MENU: MenuSectionData[] = [
  {
    id: 'frityur',
    title: 'Фритюр',
    items: [
      {
        title: 'Креветки темпура с соусом васаби-сгущенка',
        weight: '6 шт',
        price: 650,
        description: 'Состав: тигровые креветки, темпура, соус васаби-сгущенка.'
      },
      {
        title: 'Луковые кольца',
        weight: '10 шт',
        price: 300,
        description: 'Подаётся порцией из 10 шт.'
      },
      {
        title: 'Картофельные дольки',
        weight: '200 г',
        price: 350,
        description: 'Картофельные дольки со специями.'
      },
      {
        title: 'Палочки моцареллы',
        weight: '5 шт',
        price: 370,
        description: 'Палочки сыра моцарелла в панировке.'
      },
      {
        title: 'Картофель фри',
        weight: '200 г',
        price: 350,
        description: 'Классический картофель фри.'
      },
      {
        title: 'Гренки чесночные',
        weight: '100 г',
        price: 200,
        description: 'Бородинские чесночные гренки.'
      },
      {
        title: 'Наггетсы',
        weight: '7 шт',
        price: 380,
        description: 'Куриные наггетсы.'
      },
      {
        title: 'Пивная тарелка',
        isHighlighted: true,
        price: 1400,
        description: 'Состав: по 100 г картофельных долек, фри и гренок, 5 луковых колец, 3 палочки моцареллы и 5 наггетсов.'
      }
    ]
  },
  {
    id: 'supy',
    title: 'Супы',
    items: [
      {
        title: 'Том Ям',
        isSpicy: true,
        description: 'Палитра вкусов традиционного супа. Подаётся с рисом.',
        variations: [
          { name: 'с куриным филе', price: 580, weight: '500 г', description: 'Состав: бульон том ям, кокосовое молоко, черри, шампиньоны, куриное филе, кинза, кунжут, рис.' },
          { name: 'с морепродуктами', price: 680, weight: '520 г', description: 'Состав: бульон том ям, кокосовое молоко, черри, шампиньоны, кальмар, мидии, креветки, кинза, кунжут, рис.' }
        ]
      },
      {
        title: 'Фо Га',
        price: 450,
        weight: '550 г',
        description: 'Состав: куриный бульон, красный лук, куриное филе, лапша удон, соус шрирача, зеленый лук, кинза.'
      }
    ]
  },
  {
    id: 'street-food',
    title: 'Стрит фуд',
    items: [
      {
        title: 'Бургеры',
        description: 'Бургеры на картофельной булочке бриошь.',
        variations: [
          { name: 'Чикен бургер', price: 520, description: 'Состав: картофельная булочка бриошь, куриное филе су-вид, салат айсберг, томат, соус Данк, сыр моцарелла.' },
          { name: 'Гамбургер', price: 650, description: 'Состав: картофельная булочка бриошь, котлета 100% говядина, салат айсберг, томат, соус бургер.' },
          { name: 'Чизбургер', price: 700, description: 'Состав: картофельная булочка бриошь, котлета 100% говядина, сыр чеддер, салат айсберг, томат, соус бургер.' }
        ]
      },
      {
        title: 'Кесадилья',
        description: 'Запечённая кесадилья на пшеничной тортилье.',
        variations: [
          { name: 'с овощами', price: 320, weight: '210 г', description: 'Состав: пшеничная тортилья, томат, болгарский перец, белый лук, консервированная кукуруза, соус сальса, сыр моцарелла.' },
          { name: 'с курицей', price: 400, weight: '240 г', description: 'Состав: пшеничная тортилья, куриное филе су-вид, томат, болгарский перец, белый лук, консервированная кукуруза, соус сальса, сыр чеддер.' }
        ]
      },
      {
        title: 'Пицца',
        description: 'Пицца на пышном тесте.',
        variations: [
          { name: 'Маргарита', price: 500, description: 'Состав: пышное тесто, соус сальса, томат, моцарелла, оливковое масло, прованские травы.' },
          { name: 'Пепперони', price: 550, description: 'Состав: пышное тесто, соус сальса, колбаски пепперони, сыр моцарелла, прованские травы, оливковое масло.' },
          { name: 'Чикенчиз', price: 620, description: 'Состав: пышное тесто, 3 вида сыра: моцарелла, чеддер, пармезан, куриное филе су-вид, соус Данк.' }
        ]
      },
      {
        title: 'Хот-дог',
        description: 'Хот-доги на пышном тесте.',
        variations: [
          { name: 'Классический', price: 450, description: 'Состав: пышное тесто, куриная колбаска, майонез, кетчуп, горчица.' },
          { name: 'Данк', price: 550, description: 'Состав: пышное тесто, куриная колбаска, соус Данк, фарш 100% говядина, сыр чеддер, лук фри.' }
        ]
      },
      {
        title: 'Чизи Фри с говядиной',
        price: 380,
        description: 'Состав: картофель фри, фарш 100% говядина, сыр чеддер, сырный соус, сальса.'
      }
    ]
  },
  {
    id: 'salaty',
    title: 'Салаты & Поке',
    items: [
      {
        title: 'Нисуаз с тунцом',
        price: 580,
        description: 'Состав: салат айсберг, томат черри, огурец, красный лук, картофельные дольки, стручковая фасоль, яйцо, тунец, заправка нисуаз.'
      },
      {
        title: 'Поке',
        description: 'Боул на основе риса со свежими овощами.',
        variations: [
          { name: 'с курицей', price: 490, description: 'Состав: рис, куриное филе су-вид, соус Данк, стручковая фасоль, консервированная кукуруза, томат черри, битые огурцы, маринованная морковь, азиатская заправка, кунжут.' },
          { name: 'с лососем', price: 630, description: 'Состав: рис, лосось, соус Данк, стручковая фасоль, консервированная кукуруза, томат черри, битые огурцы, маринованная морковь, азиатская заправка, кунжут.' },
          { name: 'с тунцом', price: 570, description: 'Состав: рис, филе тунца, соус Данк, стручковая фасоль, консервированная кукуруза, томат черри, битые огурцы, маринованная морковь, азиатская заправка, кунжут.' }
        ]
      },
      {
        title: 'Салат с хрустящим баклажаном',
        price: 560,
        description: 'Состав: салат айсберг, тигровые креветки, баклажан, томат, кинза, кунжут, крахмал, соус сладкий чили, азиатская заправка.'
      },
      {
        title: 'Теплый салат с куриным филе',
        price: 550,
        description: 'Состав: салат айсберг, куриное филе су-вид, картофельные дольки, шампиньоны, томат черри, соус Данк, лук фри.'
      },
      {
        title: 'Цезарь',
        description: 'Классический салат с соусом цезарь и пармезаном.',
        variations: [
          { name: 'с креветкой', price: 600, description: 'Состав: салат айсберг, тигровые креветки, томат черри, соус цезарь, гренки, сыр пармезан.' },
          { name: 'с курицей', price: 500, description: 'Состав: салат айсберг, куриное филе су-вид, томат черри, соус цезарь, гренки, сыр пармезан.' }
        ]
      }
    ]
  },
  {
    id: 'rolly',
    title: 'Роллы',
    items: [
      {
        title: 'Жареные роллы',
        group: 'Большие',
        description: 'Хрустящие горячие роллы в кляре.',
        variations: [
          { name: 'с креветкой', price: 550, description: 'Состав: рис, нори, тигровая креветка, творожный сыр, огурец, кляр, соус унаги, кунжут.' },
          { name: 'с лососем', price: 570, description: 'Состав: рис, нори, творожный сыр, лосось, кляр, огурец, соус терияки, кунжут.' },
          { name: 'с тунцом', price: 550, description: 'Состав: рис, нори, творожный сыр, тунец, кляр, огурец, зеленый лук, соус спайси, кунжут.' }
        ]
      },
      {
        title: 'Калифорния',
        group: 'Большие',
        price: 590,
        description: 'Состав: рис, нори, лосось, тигровая креветка, огурец, кунжут.'
      },
      {
        title: 'Ролл запеченный',
        group: 'Большие',
        isHighlighted: true,
        price: 620,
        description: 'Состав: рис, нори, лосось, тигровая креветка, творожный сыр, снежный краб, сырная шапка.'
      },
      {
        title: 'Филадельфия',
        group: 'Большие',
        description: 'Популярные сливочные роллы.',
        variations: [
          { name: 'Классическая', price: 590, description: 'Состав: рис, нори, творожный сыр, лосось, огурец.' },
          { name: 'Унаги', price: 590, description: 'Состав: рис, нори, творожный сыр, огурец, угорь, соус унаги, кунжут.' }
        ]
      },
      {
        title: 'Маки',
        group: 'Маки',
        description: 'Классические тонкие роллы.',
        variations: [
          { name: 'с креветкой', price: 320, description: 'Состав: рис, нори, тигровая креветка.' },
          { name: 'с лососем', price: 320, description: 'Состав: рис, нори, лосось.' },
          { name: 'огурец сыр', price: 300, description: 'Состав: рис, нори, огурец, творожный сыр.' },
          { name: 'с тунцом', price: 320, description: 'Состав: рис, нори, тунец.' },
          { name: 'с угрем', price: 380, description: 'Состав: рис, нори, угорь, соус унаги, кунжут.' },
          { name: 'спайси краб', price: 300, description: 'Состав: рис, нори, снежный краб, соус спайси.' }
        ]
      },
      {
        title: 'Жареные шары',
        group: 'Шары',
        description: 'Горячие суши-шары.',
        variations: [
          { name: 'Ассорти', price: 850, description: 'Состав: по 2 шт. жареных шаров с тунцом, креветкой и лососем.' },
          { name: 'с креветкой', price: 360, description: 'Состав: рис, кляр, креветка, огурец, соус Данк, зеленый лук.' },
          { name: 'с лососем', price: 380, description: 'Состав: рис, кляр, лосось, огурец, соус терияки.' },
          { name: 'с тунцом', price: 350, description: 'Состав: рис, кляр, тунец, огурец, соус спайси, зеленый лук.' }
        ]
      }
    ]
  },
  {
    id: 'goryachee',
    title: 'Горячее',
    items: [
      {
        title: 'Жареный рис',
        description: 'Ароматный обжаренный рис WOK.',
        variations: [
          { name: 'с куриным филе', price: 520, description: 'Состав: рис, куриное филе су-вид, белый лук, морковь, болгарский перец, яйцо, соус вок, чесночное масло, кунжут, зеленый лук.' },
          { name: 'с морепродуктами', price: 620, description: 'Состав: рис, креветка, кальмар, мидии, белый лук, морковь, болгарский перец, яйцо, соус вок, чесночное масло, кунжут, зеленый лук.' },
          { name: 'с овощами', price: 420, description: 'Состав: рис, белый лук, морковь, болгарский перец, яйцо, соус вок, чесночное масло, кунжут, зеленый лук.' }
        ]
      },
      {
        title: 'Лапша Том-Ям с куриным филе',
        isSpicy: true,
        price: 550,
        description: 'Состав: лапша удон, куриное филе, шампиньоны, красный лук, перец красный, соус Том Ям, томат черри, кунжут, кинза.'
      },
      {
        title: 'Пад тай',
        description: 'Лапша на выбор: удон или гречневая соба.',
        variations: [
          { name: 'с куриным филе', price: 500, description: 'Состав: куриное филе су-вид, болгарский перец, морковь, цукини, красный лук, соус пад тай, кинза, жареный арахис, кунжут.' },
          { name: 'с морепродуктами', price: 600, description: 'Состав: креветка, кальмар, мидии, болгарский перец, морковь, цукини, красный лук, соус пад тай, кинза, жареный арахис, кунжут.' },
          { name: 'с овощами', price: 420, description: 'Состав: болгарский перец, морковь, цукини, красный лук, соус пад тай, кинза, жареный арахис, кунжут.' }
        ]
      }
    ]
  },
  {
    id: 'sousy',
    title: 'Соусы',
    items: [
      { title: 'Данк', price: 80, description: 'Фирменный соус.', isHighlighted: true },
      { title: 'Сырный', price: 80 },
      { title: 'Чесночный', price: 80 },
      { title: 'Кетчуп', price: 80 },
      { title: 'Спайси', price: 80 },
      { title: 'Сальса', price: 80 },
      { title: 'Сладкий чили', price: 80 }
    ]
  },
  {
    id: 'deserty',
    title: 'Десерты',
    items: [
      {
        title: 'Мороженое',
        price: 280,
        weight: '150 г',
        description: 'Ванильный пломбир.'
      },
      {
        title: 'Чизкейк',
        price: 300,
        description: 'Состав: песочное тесто, творожный сыр, сахарная пудра.'
      },
      {
        title: 'Штрудель с мороженым',
        price: 320,
        description: 'Состав: слоеное тесто, яблоко, изюм, грецкий орех, мороженое.'
      }
    ]
  }
];

export const BAR_MENU: MenuSectionData[] = [
  {
    id: 'kofe',
    title: 'Кофе',
    items: [
      { title: 'Эспрессо', variations: [{ weight: '30 мл', price: 180 }] },
      { title: 'Американо', variations: [{ weight: '180 мл', price: 180 }] },
      { title: 'Капучино', variations: [{ weight: '300 мл', price: 220 }] },
      { title: 'Латте', variations: [{ weight: '300 мл', price: 220 }] },
      { title: 'Флэт Уайт', variations: [{ weight: '180 мл', price: 260 }] },
    ],
  },
  {
    id: 'chay',
    title: 'Чай',
    items: [
      { title: 'Ассам', variations: [{ weight: '500 мл', price: 320 }] },
      { title: 'Сенча', variations: [{ weight: '500 мл', price: 320 }] },
      { title: 'Травяной сбор', variations: [{ weight: '500 мл', price: 320 }] },
    ],
  },
  {
    id: 'firm-chay',
    title: 'Фирменный чай',
    items: [
      { title: 'Облепиха, Груша, Розмарин', variations: [{ weight: '800 мл', price: 480 }] },
      { title: 'Имбирь, Лимон, Мёд, Мята', variations: [{ weight: '800 мл', price: 480 }] },
      { title: 'Малина, Лемонграсс, Тимьян', variations: [{ weight: '800 мл', price: 480 }] },
    ],
  },
  {
    id: 'kitay-chay',
    title: 'Китайский чай',
    note: 'Китайский чай с проведением чайной церемонии.',
    items: [
      { title: 'Шу Пуэр', price: 690 },
      { title: 'Шен Пуэр', price: 690 },
      { title: 'Габа', price: 690 },
      { title: 'Да Хун Пао', price: 690 },
      { title: 'Те Гуань Инь', price: 690 },
    ],
  },
  {
    id: 'limonady',
    title: 'Лимонады',
    items: [
      { title: 'Манго - Жасмин', variations: [{ weight: '470 мл', price: 380 }] },
      { title: 'Ежевика - Гранат', variations: [{ weight: '470 мл', price: 380 }] },
      { title: 'Груша - Алыча', variations: [{ weight: '470 мл', price: 380 }] },
      { title: 'Малина - Базилик', variations: [{ weight: '470 мл', price: 380 }] },
      { title: 'Лаванда - Ирга - Чёрная Смородина', variations: [{ weight: '470 мл', price: 380 }] },
    ],
  },
  {
    id: 'kokteyli',
    title: 'Коктейли',
    items: [
      { 
        title: 'Aperol Spritz', 
        price: 600,
        weight: '285 мл',
        alcoholStrength: 'light',
        description: 'Состав: Апероль, игристое, содовая.'
      },
      { 
        title: 'Negroni', 
        price: 540,
        weight: '105 мл',
        alcoholStrength: 'medium',
        description: 'Состав: Джин, биттер, вермут.'
      },
      { 
        title: 'Gin Peach', 
        price: 480, 
        weight: '105 мл',
        alcoholStrength: 'medium',
        description: 'Состав: Джин, персик, лаванда.'
      },
      { 
        title: 'Gin Basil Smash', 
        price: 480,
        weight: '120 мл',
        alcoholStrength: 'medium',
        description: 'Состав: Джин, базилик, лимон.'
      },
      { 
        title: 'Gin Fizz', 
        price: 480, 
        alcoholStrength: 'medium',
        description: 'Состав: Джин, лимон, содовая.'
      },
      { 
        title: 'Ecstazy', 
        price: 480, 
        weight: '150 мл',
        alcoholStrength: 'light',
        description: 'Состав: Водка, малина, кокос, ананас.'
      },
      { 
        title: 'Cosmopolitan', 
        price: 480, 
        weight: '115 мл',
        alcoholStrength: 'medium',
        description: 'Состав: Цитрусовая водка, апельсиновый ликёр, клюква, лайм.'
      },
      { 
        title: 'Pavlova', 
        price: 540, 
        weight: '115 мл',
        alcoholStrength: 'medium',
        description: 'Состав: Джин, кордиал «Павлова».'
      },
      { 
        title: 'Sicily', 
        price: 540, 
        weight: '205 мл',
        alcoholStrength: 'light',
        description: 'Состав: Джин, лимон, ревень, малина, земляника, фейхоа, яблоко.'
      },
    ],
  },
  {
    id: 'krepkiy-alkogol',
    title: 'Крепкий алкоголь',
    subHeader: 'Порция 40 мл',
    items: [
        { title: 'Водка Царская', price: 170 },
        { title: 'Водка Белуга', price: 330 },
        { title: 'Джин Barrister', price: 230 },
        { title: 'Виски William Lawson\'s', price: 270 },
        { title: 'Виски Ballantines', price: 330 },
        { title: 'Виски Jameson', price: 390 },
        { title: 'Коньяк Арарат 5 звёзд', price: 330 },
        { title: 'Текила Olmeca Silver', price: 390 },
    ]
  },
  {
    id: 'pivo',
    title: 'Пиво',
    items: [
       { title: 'Два бобра', weight: '450 мл', price: 420, description: 'Светлое фильтрованное; 4,8%.' },
       { title: 'Белый кролик', weight: '450 мл', price: 420, description: 'Светлое нефильтрованное; 4,8%.' },
       { title: 'Blanche de croix', weight: '450 мл', price: 390, description: 'Светлое нефильтрованное.' },
       { title: 'Флюгер', weight: '330 мл', price: 290, description: 'Светлое фильтрованное.' },
       { title: 'Люгер', weight: '450 мл', price: 390, description: 'Светлое нефильтрованное.' },
       { title: 'Arne', weight: '450 мл', price: 360, description: 'Светлое фильтрованное.' },
       { title: 'Сорбет малина', weight: '450 мл', description: 'Фруктовое; 4,5%.', price: 440 },
       { title: 'Sabotage', weight: '500 мл', price: 550 },
    ]
  },
  {
    id: 'napitki',
    title: 'Напитки',
    items: [
       { title: 'Cola', weight: '300 мл', price: 200 },
       { title: '7up', weight: '300 мл', price: 200 },
       { title: 'Mirinda', weight: '300 мл', price: 200 },
       { title: 'Pepsi', weight: '300 мл', price: 200 },
    ]
  },
];
