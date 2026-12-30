import type { Lang } from '../board/copy';

/**
 * /priority — приоритет, который можно сказать словами. Записи и имена примерные, это ИЛЛЮСТРАЦИЯ.
 * Веса обычного приоритета — как в Proji: высокий 100, средний 67, низкий 33.
 * kk и ar должен вычитать носитель языка.
 */

/** Записи колонки: первая — та, о которой говорит посетитель. Веса остальных — в PriorityLanding. */
type Records = [ours: string, lease: string, sign: string, photos: string];
/** Фраза посетителя → слово, причина и короткий ответ Proji AI. */
export type Phrase = { say: string; word: string; why: string; text: string };

export const PRIORITY: Record<Lang, {
  title: string; desc: string; cta: string; nav: [string, string, string]; note: string;
  hero: { h: string; grad: string; sub: string };
  gain: { h: string; items: [string, string][] };
  turn: string;
  demo: { col: string; records: Records; levels: [string, string, string]; chip: string; ask: string; pick: string; why: string; phrases: Phrase[] };
  kinds: { h: string; x: string; weight: string; items: { name: string; when: string; rows: [string, number][] | string }[] };
  yours: { h: string; items: [string, string][] };
  end: string;
}> = {
  ru: {
    title: 'proji — скажите, что важно, и приоритет встанет сам',
    desc: 'Задач много, и все срочные? Скажите, что важно: Proji AI расставит их по порядку, и команда займётся главным.',
    cta: 'Попробовать',
    nav: ['Пример', 'Как работает', 'Способы'],
    note: 'Пример работает прямо здесь, данные примерные',
    hero: { h: 'Задач много.', grad: 'И все срочные', sub: 'Берётесь за одну, горит другая, а самая важная теряется. В Proji просто скажите, что важно: ИИ-помощник поднимет эту задачу выше, и вся команда это увидит.' },
    gain: { h: 'Что вы получите', items: [['Вы не тонете в задачах', 'Открыли доску и сразу видите, с чего начать. Остальное подождёт.'], ['Команда делает главное', 'Сотрудники берут верхнюю задачу, а не ту, о которой громче просят.'], ['Работа идёт быстрее', 'Никто не ждёт ответа «что делать сначала»: порядок виден всем.']] },
    turn: 'Теперь скажите вы',
    demo: {
      col: 'Нужно сделать', records: ['Проверить страховку', 'Подписать аренду', 'Заказать вывеску', 'Фото для Instagram'], levels: ['Высокий', 'Средний', 'Низкий'],
      chip: 'Приоритет', ask: 'Как вы видите приоритет этой задачи?', pick: 'Скажите, что с ней:', why: 'Почему',
      phrases: [
        { say: 'Страховая ждёт ответ до пятницы', word: 'Высокий', why: 'страховая ждёт ответ до пятницы', text: 'Поставил первой: ответ нужен до пятницы.' },
        { say: 'Ждём ответ страховой', word: 'Ждём страховую', why: 'страховая ещё не ответила', text: 'Пока ждёте, задача стоит ниже тех, что можно делать.' },
        { say: 'Важнее вывески, но после аренды', word: 'Средний', why: 'важнее вывески, но после аренды', text: 'Задача встала ровно между ними.' },
      ],
    },
    kinds: {
      h: 'Какой способ выбрать', x: 'Выберите привычный или говорите словами, Proji поймёт любой.', weight: 'вес',
      items: [
        { name: 'Обычный', when: 'Быстро, без подсчётов.', rows: [['Высокий', 100], ['Средний', 67], ['Низкий', 33]] },
        { name: 'Срочно и важно', when: 'Что сделать самому, а что поручить.', rows: [['Сделать сейчас', 100], ['Запланировать', 75], ['Поручить', 50], ['Отложить', 25]] },
        { name: 'MoSCoW', when: 'К запуску или сроку: что обязательно, а что подождёт.', rows: [['Must — без этого нельзя', 100], ['Should — нужно, но можно позже', 75], ['Could — хорошо бы', 50], ["Won't — не в этот раз", 25]] },
        { name: 'RICE', when: 'Много идей, мало рук: сколько пользы на единицу усилий.', rows: 'Охват × влияние × уверенность ÷ усилия' },
        { name: 'ICE', when: 'Как RICE, но быстрее: три оценки от 1 до 10.', rows: 'Влияние × уверенность × лёгкость' },
        { name: 'WSJF', when: 'Когда задержка стоит денег.', rows: '(Ценность + срочность + снижение риска) ÷ размер работы' },
        { name: 'Свои слова', when: 'Ваше слово, ваш значок и ваш вес.', rows: [['Обещали клиенту', 90], ['Ждём банк', 20]] },
      ],
    },
    yours: { h: 'Решаете вы', items: [['Видно почему', 'Причина стоит рядом с приоритетом. Команда не спрашивает и не гадает.'], ['Можно выбрать самому', 'Не согласны с Proji? Откройте список и поставьте своё.'], ['Вопрос ничего не меняет', 'Спросите «а если поставить ниже?», и Proji ответит. Приоритет останется прежним.']] },
    end: 'Скажите, что важно, и не тоните в задачах',
  },
  kk: {
    title: 'proji — не маңызды екенін айтыңыз, басымдық өзі қойылады',
    desc: 'Тапсырма көп, бәрі шұғыл ма? Не маңызды екенін айтыңыз: Proji AI оларды ретімен қояды, ал команда маңыздысымен айналысады.',
    cta: 'Байқап көру',
    nav: ['Мысал', 'Қалай істейді', 'Тәсілдер'],
    note: 'Мысал дәл осы жерде жұмыс істейді, деректер мысал үшін',
    hero: { h: 'Тапсырма көп.', grad: 'Бәрі шұғыл', sub: 'Біреуін бастасаңыз, екіншісі асықтырады, ал ең маңыздысы назардан тыс қалады. Proji-де не маңызды екенін айтыңыз: ЖИ-көмекші сол тапсырманы жоғары көтереді, оны бүкіл команда көреді.' },
    gain: { h: 'Сіз не аласыз', items: [['Тапсырмаға көміліп қалмайсыз', 'Тақтаны аштыңыз да, неден бастау керегін бірден көрдіңіз. Қалғаны күте тұрады.'], ['Команда маңыздысын істейді', 'Қызметкерлер біреу қатты сұраған тапсырманы емес, тізімнің басында тұрғанын алады.'], ['Жұмыс жылдамырақ жүреді', '«Алдымен не істейміз?» деген сұраққа ешкім жауап күтіп отырмайды: рет бәріне көрінеді.']] },
    turn: 'Енді сіз айтыңыз',
    demo: {
      col: 'Істеу керек', records: ['Сақтандыруды тексеру', 'Жалдау шарты', 'Маңдайшаға тапсырыс', 'Instagram фотосы'], levels: ['Жоғары', 'Орташа', 'Төмен'],
      chip: 'Басымдық', ask: 'Бұл тапсырманың басымдығын қалай көресіз?', pick: 'Не болып жатқанын айтыңыз:', why: 'Себебі',
      phrases: [
        { say: 'Сақтандыру компаниясы жұмаға дейін жауап күтеді', word: 'Жоғары', why: 'жұмаға дейін жауап күтіп отыр', text: 'Бірінші орынға қойдым: жауап жұмаға дейін керек.' },
        { say: 'Сақтандыру компаниясының жауабын күтеміз', word: 'Жауап күтеміз', why: 'компания әлі жауап берген жоқ', text: 'Күтіп тұрғанда тапсырма істеуге болатындардан төмен тұрады.' },
        { say: 'Маңдайшадан маңызды, бірақ жалдаудан кейін', word: 'Орташа', why: 'маңдайшадан маңызды, жалдаудан кейін', text: 'Тапсырма дәл екеуінің арасына тұрды.' },
      ],
    },
    kinds: {
      h: 'Қай тәсілді таңдау керек', x: 'Үйренгеніңізді таңдаңыз немесе сөзбен айтыңыз, Proji кез келгенін түсінеді.', weight: 'салмағы',
      items: [
        { name: 'Кәдімгі', when: 'Жылдам, есепсіз.', rows: [['Жоғары', 100], ['Орташа', 67], ['Төмен', 33]] },
        { name: 'Шұғыл және маңызды', when: 'Нені өзіңіз жасайсыз, нені тапсырасыз.', rows: [['Қазір жасау', 100], ['Жоспарлау', 75], ['Тапсыру', 50], ['Кейінге қалдыру', 25]] },
        { name: 'MoSCoW', when: 'Іске қосуға немесе мерзімге: не міндетті, не күте алады.', rows: [['Must — онсыз болмайды', 100], ['Should — керек, бірақ кейін де болады', 75], ['Could — болса жақсы', 50], ["Won't — бұл жолы емес", 25]] },
        { name: 'RICE', when: 'Идея көп, адам аз: күш бірлігіне қанша пайда.', rows: 'Қамту × әсер × сенімділік ÷ күш' },
        { name: 'ICE', when: 'RICE сияқты, бірақ жылдамырақ: 1-ден 10-ға дейін үш баға.', rows: 'Әсер × сенімділік × жеңілдік' },
        { name: 'WSJF', when: 'Кешігу ақшаға түскенде.', rows: '(Құндылық + шұғылдық + тәуекелді азайту) ÷ жұмыс көлемі' },
        { name: 'Өз сөздеріңіз', when: 'Өз сөзіңіз, белгішеңіз және салмағыңыз.', rows: [['Клиентке уәде еттік', 90], ['Банкті күтеміз', 20]] },
      ],
    },
    yours: { h: 'Шешім сізде', items: [['Себебі көрініп тұрады', 'Себеп басымдықтың қасында тұр. Команда сұрамайды, болжамайды.'], ['Өзіңіз таңдай аласыз', 'Proji-мен келіспесеңіз, тізімді ашып, өзіңіз қойыңыз.'], ['Сұрақ ештеңені өзгертпейді', '«Төменірек қойсақ ше?» деп сұраңыз, Proji жауап береді. Басымдық өзгермейді.']] },
    end: 'Не маңызды екенін айтыңыз, тапсырмаға көмілмеңіз',
  },
  en: {
    title: 'proji — say what matters and the priority sets itself',
    desc: 'Too many tasks, all of them urgent? Say what matters: Proji AI puts them in order and your team does what counts.',
    cta: 'Try it',
    nav: ['Example', 'How it works', 'Methods'],
    note: 'The example works right here, the data is sample data',
    hero: { h: 'Too many tasks.', grad: 'All of them urgent', sub: 'You start one, another is on fire, and the one that matters most gets lost. In Proji you just say what matters: the AI assistant moves that task up, and the whole team sees it.' },
    gain: { h: 'What you get', items: [['You stop drowning in tasks', 'Open the board and see where to start. The rest can wait.'], ['Your team does what matters', 'People take the task at the top, not the one someone shouts about.'], ['Work moves faster', 'Nobody waits to hear what comes first: everyone sees the order.']] },
    turn: 'Now you say it',
    demo: {
      col: 'To do', records: ['Check the insurance', 'Sign the lease', 'Order the shop sign', 'Instagram photos'], levels: ['High', 'Medium', 'Low'],
      chip: 'Priority', ask: 'How do you see the priority of this task?', pick: 'Tell it what is going on:', why: 'Why',
      phrases: [
        { say: 'The insurer needs an answer by Friday', word: 'High', why: 'the insurer needs an answer by Friday', text: 'I put it first: the answer is due by Friday.' },
        { say: 'We are waiting for the insurer', word: 'Waiting for reply', why: 'the insurer has not replied yet', text: 'While you wait, the task sits below the work you can do now.' },
        { say: 'Above the sign, but after the lease', word: 'Medium', why: 'above the sign, but after the lease', text: 'It now sits right between the two.' },
      ],
    },
    kinds: {
      h: 'Which method to pick', x: 'Pick the one you know or just talk. Proji understands any of them.', weight: 'weight',
      items: [
        { name: 'Basic', when: 'Quick, no maths.', rows: [['High', 100], ['Medium', 67], ['Low', 33]] },
        { name: 'Urgent and important', when: 'Do it yourself or hand it over.', rows: [['Do now', 100], ['Schedule', 75], ['Delegate', 50], ['Postpone', 25]] },
        { name: 'MoSCoW', when: 'For a launch or a deadline: what is a must and what can wait.', rows: [['Must: cannot do without it', 100], ['Should: needed, but can wait', 75], ['Could: nice to have', 50], ["Won't: not this time", 25]] },
        { name: 'RICE', when: 'Many ideas, few hands: value per unit of effort.', rows: 'Reach × impact × confidence ÷ effort' },
        { name: 'ICE', when: 'Like RICE but faster: three scores from 1 to 10.', rows: 'Impact × confidence × ease' },
        { name: 'WSJF', when: 'When delay costs money.', rows: '(Value + urgency + risk reduction) ÷ job size' },
        { name: 'Your own words', when: 'Your word, your icon and your weight.', rows: [['Promised to a client', 90], ['Waiting for bank', 20]] },
      ],
    },
    yours: { h: 'You decide', items: [['The reason is visible', 'It stands next to the priority. The team does not have to ask or guess.'], ['You can pick it yourself', 'Disagree with Proji? Open the list and set your own.'], ['A question changes nothing', 'Ask “what if I put it lower?” and Proji answers. The priority stays the same.']] },
    end: 'Say what matters and stop drowning in tasks',
  },
  ar: {
    title: 'proji — قل ما هو المهم وتُضبط الأولوية وحدها',
    desc: 'مهام كثيرة وكلها عاجلة؟ قل ما هو المهم: يرتّبها Proji AI، ويعمل فريقك على الأهم.',
    cta: 'جرّب',
    nav: ['مثال', 'كيف يعمل', 'الطرق'],
    note: 'المثال يعمل هنا مباشرة، والبيانات تجريبية',
    hero: { h: 'مهام كثيرة.', grad: 'وكلها عاجلة', sub: 'تبدأ بواحدة فتستعجلك أخرى، وتضيع المهمة الأهم. في Proji قل فقط ما هو المهم: يرفع المساعد الذكي هذه المهمة، ويراها الفريق كله.' },
    gain: { h: 'ما الذي ستحصل عليه', items: [['لن تغرق في المهام', 'تفتح اللوحة فترى من أين تبدأ. والباقي ينتظر.'], ['فريقك ينجز الأهم', 'يأخذ الموظفون المهمة الأولى في القائمة، لا التي يلحّ عليها الآخرون.'], ['العمل أسرع', 'لا أحد ينتظر من يقول له بماذا يبدأ: الترتيب ظاهر للجميع.']] },
    turn: 'والآن قل أنت',
    demo: {
      col: 'للتنفيذ', records: ['مراجعة التأمين', 'توقيع الإيجار', 'طلب لافتة المحل', 'صور إنستغرام'], levels: ['عالية', 'متوسطة', 'منخفضة'],
      chip: 'الأولوية', ask: 'كيف ترى أولوية هذه المهمة؟', pick: 'قل ما وضعها:', why: 'السبب',
      phrases: [
        { say: 'شركة التأمين تنتظر الرد قبل الجمعة', word: 'عالية', why: 'شركة التأمين تنتظر الرد قبل الجمعة', text: 'وضعتها في المقدمة: الرد مطلوب قبل الجمعة.' },
        { say: 'ننتظر رد شركة التأمين', word: 'ننتظر الرد', why: 'شركة التأمين لم ترد بعد', text: 'أثناء الانتظار تبقى المهمة أسفل ما يمكن تنفيذه الآن.' },
        { say: 'أهم من اللافتة لكن بعد الإيجار', word: 'متوسطة', why: 'أهم من اللافتة لكن بعد الإيجار', text: 'أصبحت المهمة بينهما تمامًا.' },
      ],
    },
    kinds: {
      h: 'أي طريقة تختار', x: 'اختر ما اعتدت عليه أو تكلم فقط، وسيفهم Proji.', weight: 'الوزن',
      items: [
        { name: 'العادية', when: 'سريعة وبلا حساب.', rows: [['عالية', 100], ['متوسطة', 67], ['منخفضة', 33]] },
        { name: 'عاجل ومهم', when: 'ما تنفذه بنفسك وما تكلّف به غيرك.', rows: [['نفّذ الآن', 100], ['خطّط', 75], ['كلّف', 50], ['أجّل', 25]] },
        { name: 'MoSCoW', when: 'لإطلاق أو موعد: ما هو إلزامي وما يمكن أن ينتظر.', rows: [['Must: لا غنى عنه', 100], ['Should: مطلوب ويمكن لاحقًا', 75], ['Could: يُستحسن', 50], ["Won't: ليس هذه المرة", 25]] },
        { name: 'RICE', when: 'أفكار كثيرة وأيدٍ قليلة: الفائدة لكل جهد.', rows: 'الوصول × الأثر × الثقة ÷ الجهد' },
        { name: 'ICE', when: 'مثل RICE لكن أسرع: ثلاث درجات من 1 إلى 10.', rows: 'الأثر × الثقة × السهولة' },
        { name: 'WSJF', when: 'عندما يكلّف التأخير مالًا.', rows: '(القيمة + الإلحاح + تقليل المخاطر) ÷ حجم العمل' },
        { name: 'كلماتك', when: 'كلمتك وأيقونتك ووزنك.', rows: [['وعدنا العميل', 90], ['ننتظر البنك', 20]] },
      ],
    },
    yours: { h: 'القرار لك', items: [['السبب ظاهر', 'يقف بجانب الأولوية. لا يسأل الفريق ولا يخمّن.'], ['يمكنك الاختيار بنفسك', 'لا توافق Proji؟ افتح القائمة واختر ما يناسبك.'], ['السؤال لا يغيّر شيئًا', 'اسأل «ماذا لو خفّضتها؟» وسيجيب Proji. تبقى الأولوية كما هي.']] },
    end: 'قل ما هو المهم، ولا تغرق في المهام',
  },
};
