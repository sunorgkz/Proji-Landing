import type { Lang } from '../board/copy';

/** История при прокрутке: сцены ролика «Скажите, что важно». *Так* отмечены мятные слова. kk и ar должен вычитать носитель. */
export const STORY: Record<Lang, { illu: string;
  rows: [insurance: string, lease: string, sign: string, photos: string, menu: string]; loan: string;
  whyInsurance: string; whyLoan: string; wait: [say: string, word: string]; score: string; you: string; mine: string; team: string; people: [string, string, string]; more: string; urgent: string; done: string; h: string[][];
}> = {
  ru: { illu: 'Иллюстрация, примерные данные',
    rows: ['Проверить страховку', 'Подписать аренду', 'Заказать вывеску', 'Фото для Instagram', 'Напечатать меню'], loan: 'Взять кредит',
    whyInsurance: 'Ответ до пятницы', whyLoan: 'Банк не ответил', wait: ['Ждём ответ банка', 'Ждём банк'], score: 'Оценка в числах', you: 'Вы', mine: 'Мои задачи', team: 'Команда сегодня', people: ['Айгуль', 'Тимур', 'Дана'], more: 'и ещё 15 задач', urgent: 'Срочно', done: 'Готово',
    h: [['За что браться?', '*Важная теряется*'], ['Просто скажите, *что\u00a0важно*'], ['Вы сказали.', 'Задача *уже\u00a0наверху*'], ['Ждёте ответ?', 'Proji *так\u00a0и\u00a0пометит*'],
      ['Ваш способ *тоже\u00a0здесь*'], ['Не согласны? Выберите\u00a0сами.', '*Решаете\u00a0вы*'], ['Команда делает главное.', '*Вы\u00a0не\u00a0тонете в\u00a0задачах*']],
  },
  kk: { illu: 'Иллюстрация, мысал деректер',
    rows: ['Сақтандыруды тексеру', 'Жалдау шарты', 'Маңдайшаға тапсырыс', 'Instagram фотосы', 'Мәзірді басып шығару'], loan: 'Несие алу',
    whyInsurance: 'Жұмаға дейін жауап', whyLoan: 'Жауап жоқ', wait: ['Банктің жауабын күтеміз', 'Банкті күтеміз'], score: 'Санмен баға', you: 'Сіз', mine: 'Менің тапсырмаларым', team: 'Команда бүгін', people: ['Айгүл', 'Тимур', 'Дана'], more: 'тағы 15 тапсырма', urgent: 'Шұғыл', done: 'Дайын',
    h: [['Неден бастау керек?', '*Маңыздысы қалып қояды*'], ['Жай ғана айтыңыз: *не\u00a0маңызды*'], ['Сіз айттыңыз.', 'Тапсырма *жоғарыда\u00a0тұр*'], ['Күтесіз бе?', 'Proji *белгілеп\u00a0қояды*'],
      ['Сіздің тәсіліңіз *де\u00a0осында*'], ['Келіспейсіз бе? Өзіңіз\u00a0таңдаңыз.', '*Шешім\u00a0сізде*'], ['Команда маңыздысын істейді.', '*Сіз тапсырмаға көмілмейсіз*']],
  },
  en: { illu: 'Illustration, sample data',
    rows: ['Check the insurance', 'Sign the lease', 'Order the shop sign', 'Instagram photos', 'Print the menu'], loan: 'Get the loan',
    whyInsurance: 'Answer by Friday', whyLoan: 'Bank has not replied', wait: ['We are waiting for the bank', 'Waiting for bank'], score: 'A numeric score', you: 'You', mine: 'My tasks', team: 'The team today', people: ['Aigul', 'Timur', 'Dana'], more: 'and 15 more tasks', urgent: 'Urgent', done: 'Done',
    h: [['Where to start?', '*The key task gets\u00a0lost*'], ['Just say *what\u00a0matters*'], ['You said it.', 'The task *is\u00a0on\u00a0top*'], ['Waiting for a reply?', 'Proji *makes\u00a0a\u00a0note*'],
      ['Your method *is\u00a0here\u00a0too*'], ['Disagree? Pick\u00a0it\u00a0yourself.', '*You decide*'], ['The team does what matters.', '*You stop drowning in\u00a0tasks*']],
  },
  ar: { illu: 'رسم توضيحي، بيانات تجريبية',
    rows: ['مراجعة التأمين', 'توقيع الإيجار', 'طلب لافتة المحل', 'صور إنستغرام', 'طباعة قائمة الطعام'], loan: 'الحصول على القرض',
    whyInsurance: 'الرد قبل الجمعة', whyLoan: 'لم يرد البنك', wait: ['ننتظر رد البنك', 'ننتظر البنك'], score: 'تقييم بالأرقام', you: 'أنت', mine: 'مهامي', team: 'الفريق اليوم', people: ['آيغول', 'تيمور', 'دانا'], more: 'و15 مهمة أخرى', urgent: 'عاجل', done: 'تم',
    h: [['من أين تبدأ؟', '*والمهمة الأهم تضيع*'], ['قل فقط *ما هو المهم*'], ['أنت قلت.', 'والمهمة *في الأعلى*'], ['تنتظر رداً؟', 'Proji *يسجّل ذلك*'],
      ['طريقتك *هنا أيضاً*'], ['لا توافق؟ اختر\u00a0بنفسك.', '*القرار لك*'], ['الفريق ينجز الأهم.', '*ولن تغرق في\u00a0المهام*']],
  },
};
