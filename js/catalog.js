/* ============================================================
   КАТАЛОГ МАТЕРИАЛОВ
   ------------------------------------------------------------
   Поля:

   id          — короткое латинское имя. Совпадает с именем файла
                 обложки и с адресом проекта.
   title       — название, которое видит человек
   category    — "interactive" | "games" | "applique"
   type        — урок | квест | квиз | игра | история |
                 раскраска | пазл | открытка | аппликация | набор
   theme       — тема: Рождество, Пасха, Притчи, Псалмы и т.д.
   series      — (необязательно) серия, например "Вовчик"
   access      — "free" (бесплатно) | "paid" (по подписке)
   cover       — "assets/covers/<id>.png"  (800x600).
                 Нет картинки — оставьте cover: "" — будет заглушка.
   url         — адрес веб-проекта: "rozdestvo/"
   file        — (для скачиваемых) "assets/appliques/<id>.pdf"
   description — 2–3 предложения

   Порядок блоков = порядок карточек на сайте.
   ============================================================ */

window.CATALOG = [

    

    {
        id: "hurry-to-hear",
        title: "Авив спешит услышать Весть",
        category: "interactive",
        type: "квест",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-13",
        cover: "assets/covers/hurry-to-hear.png",
        url: "hurry-to-hear/",
        buyUrl: "podpiska/",
        description:
            "Пастушок Авив загоняет овец, а остальные пастухи уже у костра — туда скоро придёт Ангел " +
            "с радостной вестью. Помоги Авиву собрать овец и успеть к ним: расставь их по местам — " +
            "и узнаешь три важных слова. «Ныне родился вам в городе Давидовом Спаситель, " +
            "Который есть Христос Господь» (Лук. 2:11)."
    },

    {
        id: "hurry-up-for-easter",
        title: "Лестница Авива — успеть к Пасхе",
        category: "interactive",
        type: "квест",
        theme: "Пасха",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/hurry-up-for-easter.png",
        url: "hurry-up-for-easter/",
        buyUrl: "podpiska/",
        description:
            "Древний Египет. Скоро полночь — час, когда ангел-губитель пройдёт по земле, и только кровь " +
            "агнца на косяках спасёт дом. Мальчик Авив не достаёт до верхнего дверного косяка — " +
            "помоги ему построить лестницу из трёх ступеней: отвечай на вопросы, собирай ступени " +
            "(Рождество, Светильник, Освобождение) и узнай, Кто есть истинный Пасхальный Агнец. " +
            "Пасха — это Христос! Христос воскрес!"
    },

    {
        id: "the-potter-s-house",
        title: "Дом горшечника",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/the-potter-s-house.png",
        url: "the-potter-s-house/",
        buyUrl: "podpiska/",
        description:
            "Пророк Иеремия слышит от Бога: «Встань и сойди в дом горшечника». Никакой полной " +
            "картины и объяснений — зачем? Но он встал и пошёл… Соберите пазл — и увидите, " +
            "куда привёл Иеремию шаг послушания, и почему иногда Бог не даёт ответы сразу."
    },

    {
        id: "the-trial-of-Egypt",
        title: "Суд над египетскими богами",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/the-trial-of-Egypt.png",
        url: "the-trial-of-Egypt/",
        buyUrl: "podpiska/",
        description:
            "Ты знаешь историю о десяти казнях? Каждая из них — не просто бедствие, а удар " +
            "по конкретному богу Египта. В интерактиве: 10 казней — 10 поражённых божеств, " +
            "яркие иллюстрации и библейский стих к каждой. Выбирай картинку — изучай смысл."
    },

    {
        id: "elena-s-lesson",
        title: "Кто что сделал? Урок с Еленой",
        category: "interactive",
        type: "урок",
        theme: "Пасха",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/elena-s-lesson.png",
        url: "elena-s-lesson/",
        buyUrl: "podpiska/",
        description:
            "Пасхальный интерактив для детей по Деяниям 2:22–24. Вместе с учителем Еленой дети " +
            "сами увидят в Писании: что делал Иисус, что сделали люди, что сделал Бог — " +
            "и почему смерть проиграла."
    },

    {
        id: "let-s-take-a-peek",
        title: "Давай подсмотрим",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/let-s-take-a-peek.png",
        url: "let-s-take-a-peek/",
        buyUrl: "podpiska/",
        description:
            "За Даниилом постоянно «подсматривали»: сделает — не сделает, согрешит — не согрешит. " +
            "Загляните за кулисы и проследите за его выбором: стол царя (Дан. 1:8), запрет " +
            "на молитву (Дан. 6:10), ров со львами (Дан. 6:21–22). В конце — выводы о верности " +
            "Богу в любой ситуации."
    },

    {
        id: "christmas-card",
        title: "Рождественская открытка",
        category: "interactive",
        type: "открытка",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-card.png",
        url: "christmas-card/",
        description:
            "Открытка от «Указателей»: звёздное небо, Вифлеемская звезда и поздравление. " +
            "Нажмите «Открыть открытку» — и она оживёт. Можно поделиться во ВКонтакте."
    },

    {
        id: "inductive-bible-study",
        title: "Индуктивное изучение Библии",
        category: "interactive",
        type: "исследование",
        theme: "Библия",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/inductive-bible-study.png",
        url: "inductive-bible-study/",
        buyUrl: "podpiska/",
        description:
            "Наблюдение, толкование, применение — три шага, которые помогают не просто читать, " +
            "а глубоко понимать и применять Слово Божье. Нажми на карточку — и увидишь " +
            "объяснение и практические шаги."
    },

    {
        id: "in-the-beginning-was-the-word",
        title: "В начале было Слово",
        category: "interactive",
        type: "исследование",
        theme: "Библия",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/in-the-beginning-was-the-word.png",
        url: "in-the-beginning-was-the-word/",
        buyUrl: "podpiska/",
        description:
            "Индуктивное изучение Иоанна 1:1-14: наблюдай, размышляй, применяй. Найди все " +
            "упоминания «Слова» и местоимения (Он, Оно, Его, Нём), ответь на вопросы " +
            "и сделай вывод: «Слово стало плотию и обитало с нами» (Ин. 1:14)."
    },

    {
        id: "way-markers",
        title: "Указатели пути",
        category: "interactive",
        type: "квест",
        theme: "Библия",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/way-markers.png",
        url: "way-markers/",
        buyUrl: "podpiska/",
        description:
            "Порой мы оказываемся на распутье. Трудности, вопросы, неизвестность… Кто укажет нам путь? " +
            "Нажимай на шаг — и откроется стих-указатель. Семь шагов путешествия по Писанию: " +
            "Псалом 31:8, Притчи 3:5-6, Исаия 42:16, Иоанна 14:6 и другие."
    },

    {
        id: "keyword-faith",
        title: "Ключевое слово: Вера",
        category: "interactive",
        type: "исследование",
        theme: "Библия",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/keyword-faith.png",
        url: "keyword-faith/",
        buyUrl: "podpiska/",
        description:
            "Индуктивное изучение Галатам 3:6-9: наблюдай, размышляй, применяй. Найди все " +
            "упоминания слова «вера» в отрывке, ответь на вопросы и сделай вывод — " +
            "с практическим заданием на неделю."
    },

    {
        id: "a-bench-of-hope",
        title: "Скамейка надежды",
        category: "interactive",
        type: "урок",
        theme: "Библия",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/a-bench-of-hope.png",
        url: "a-bench-of-hope/",
        buyUrl: "podpiska/",
        description:
            "Подойдите и присядьте на скамейку к одинокому мальчику. Его душу борют печаль и сомнения: " +
            "«Я никому не нужен», «У меня ничего не получается», «Что меня ждёт впереди?» " +
            "Откройте Библию и подберите стихи, которые вернут ему свет и надежду. Урок о том, " +
            "что хороший стих не универсален: важно понимать, что говорить, кому, с какой целью и как."
    },

    {
        id: "return-to-the-father",
        title: "Возвращение к Отцу",
        category: "interactive",
        type: "урок",
        theme: "Притчи",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/return-to-the-father.png",
        url: "return-to-the-father/",
        buyUrl: "podpiska/",
        description:
            "Помоги сыну вернуться домой к Отцу. Прочитай притчу о блудном сыне (Луки 15:11-32) " +
            "и пройди пять вопросов: почему сын ушёл из дома, что помогло ему опомниться, " +
            "как встретил его отец. В конце — главное: не наш путь к Богу, а Его бегущая " +
            "навстречу любовь. Возвращение домой всегда возможно."
    },

    {
        id: "light-of-christ",
        title: "Свет Христов",
        category: "interactive",
        type: "игра",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/light-of-christ.png",
        url: "light-of-christ/",
        buyUrl: "podpiska/",
        description:
            "Шесть картинок о свете: нажимай на кнопку — и мерцает новая картинка со стихом " +
            "из Писания. «Свет во тьме светит, и тьма не объяла его» (Иоанна 1:5), " +
            "«Народ, сидящий во тьме, увидел свет великий» (Матфея 4:16), " +
            "«Я свет миру» (Иоанна 8:12)."
    },

    {
        id: "traces-of-jonah",
        title: "По следам непослушного пророка",
        category: "interactive",
        type: "квест",
        theme: "Пророки",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/traces-of-Jonah.png",
        url: "traces-of-Jonah/",
        buyUrl: "podpiska/",
        description:
            "Помнишь историю пророка Ионы? Приглашаем в интерактивное приключение: взять след " +
            "вместе с собакой Рексом, раскрыть удивительные противоречия в сердце самого пророка " +
            "и узнать, что хотел сказать Бог этой историей."
    },

    {
        id: "what-angels-said",
        title: "Что сказали Ангелы?",
        category: "interactive",
        type: "исследование",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/what-angels-said.png",
        url: "what-angels-said/",
        buyUrl: "podpiska/",
        description:
            "Пять персонажей истории Рождества: Захария, Мария, Иосиф, пастухи и волхвы. " +
            "Нажимайте на каждого — и увидите, что Ангел сказал именно ему. Слова из Евангелия: " +
            "Луки 1–2, Матфея 1–2."
    },

    {
        id: "missing-sheep",
        title: "Пропавшая овца",
        category: "interactive",
        type: "игра",
        theme: "Притчи",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/missing-sheep.png",
        url: "missing-sheep/",
        buyUrl: "podpiska/",
        description:
            "В этот раз мы отправляемся с пастушком искать его непослушных овечек. " +
            "Дети помогают находить их, перетаскивая овечек на места-заплатки. Когда все 10 " +
            "собраны — картинка оживает! Что узнают дети: пастух заботится о каждой овечке; " +
            "Иисус — наш Добрый Пастырь; Он ищет каждого из нас с любовью. " +
            "В конце — притча из Луки 15."
    },

    {
        id: "christmas-voices",
        title: "Рождественские голоса",
        category: "interactive",
        type: "квиз",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-voices.png",
        url: "christmas-voices/",
        description:
            "В рождественскую ночь и в дни после неё звучали особые голоса. Сопоставьте " +
            "реплики с героями — Марией, Симеоном, Анной, пастухами, волхвами и Иродом — " +
            "и услышьте, как по-разному люди встретили Христа."
    },

    {
        id: "magi-message",
        title: "Расшифруй послание волхвов",
        category: "interactive",
        type: "исследование",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/magi-message.png",
        url: "magi-message/",
        description:
            "Три дара, три пути — и одно послание. Выбирайте раздел: «Дары», " +
            "«Мудрецы» или «Эпилог». Что значили золото, ладан и смирна? Кем были " +
            "волхвы и что они искали на самом деле? В конце — вопрос лично к тебе: " +
            "а какой дар принесёшь ты?"
    },

    {
        id: "bethlehem-star",
        title: "По свету Вифлеемской звезды",
        category: "interactive",
        type: "исследование",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/bethlehem-star.png",
        url: "bethlehem-star/",
        description:
            "Четыре тропы за Вифлеемской звездой: дорога к яслям, пророчества, " +
            "реакция мира и дар для тебя. Проверь, что знаешь об обстоятельствах той " +
            "ночи. Восстанови пророчества о Мессии, перетащив слова в пропуски. " +
            "Сопоставь героев с их откликом на рождение Иисуса. А в конце — задумайся, " +
            "что этот дар значит лично для тебя."
    },

    {
        id: "ready-for-battle",
        title: "К битве готов",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/ready-for-battle.png",
        url: "ready-for-battle/",
        files: [
            { label: "Скачать: воин, снаряжение и рабочий лист", path: "assets/appliques/ready-for-battle.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Сколько предметов воинского снаряжения перечисляет апостол Павел в Ефесянам 6:14-17? " +
            "Ребёнок читает стих, отмечает найденное — и разбирает каждый предмет: пояс истины, " +
            "броня праведности, обувь благовестия, щит веры, шлем спасения, меч духовный. " +
            "В комплекте: бумажная кукла воина для вырезания и рабочий лист с заданием."
    },

    {
        id: "christmas-cube",
        title: "Рождественский кубик Блума",
        category: "interactive",
        type: "игра",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-cube.png",
        video: "assets/videos/christmas-cube.mp4",
        url: "christmas-cube/",
        files: [
            { label: "Скачать: развёртка кубика", path: "assets/appliques/christmas-cube-1.pdf" },
            { label: "Скачать: 6 картинок", path: "assets/appliques/christmas-cube-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Интерактивный и бумажный кубик Блума к Рождеству. Нажмите «Бросить кубик» — " +
            "выпадает одно из шести событий рождественской истории и вопрос для размышления. " +
            "А развёртка поможет сделать такой же кубик из бумаги: вырезать, склеить и бросать " +
            "уже в парах. В комплекте — два PDF и видео-пример."
    },

    {
        id: "the-caught-fish",
        title: "Рыбы Петра",
        category: "interactive",
        type: "урок",
        theme: "Жизнь Иисуса",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/the-caught-fish.png",
        url: "the-caught-fish/",
        buyUrl: "podpiska/",
        description:
            "Всю ночь Пётр ловил рыбу — и ничего не поймал. Пустые сети, усталость, обида… " +
            "Но пришёл Иисус и сказал: «Закиньте сеть ещё раз». Поможем Петру собрать чудо: " +
            "ищем рыбу под водой в виде пазла-заплаток. Узнаем, почему Пётр упал на колени. " +
            "И сделаем вывод: послушание Христу меняет всё."
    },

    {
        id: "christ-in-psalms",
        title: "Христос в Псалмах",
        category: "interactive",
        type: "урок",
        theme: "Псалмы",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christ-in-psalms.png",
        url: "psalms/",
        buyUrl: "podpiska/",
        description:
            "Серия из 9 интерактивных уроков: Вступление и восемь псалмов — 2, 15, 21, 22, " +
            "40, 68, 109 и 117. В каждом уроке — чтение Псалма, задание (найти слова, " +
            "сопоставить пророчество с событием) и связь с Новым Заветом. Ведёт урок " +
            "Кристина, а в конце каждого — переход к следующему."
    },

    {
        id: "color-christmas",
        title: "Раскрась Рождество",
        category: "interactive",
        type: "квест",
        theme: "Новый Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/color-christmas.png",
        url: "https://ykazateli.com/color-christmas/",
        buyUrl: "podpiska/",
        description:
            "Оживший карандаш Штрих рисует ночь Рождества, а ребёнок помогает ей наполниться " +
            "красками: каждый верный ответ добавляет новый цвет на картину. " +
            "Не раскраска, а путешествие, где ребёнок становится соавтором чуда."
    },

    {
        id: "vest-s-nebes",
        title: "Весть с небес",
        category: "interactive",
        type: "квиз",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/vest-s-nebes.png",
        url: "https://ykazateli.com/vest-s-nebes/",
        buyUrl: "podpiska/",
        description:
            "Ангел является пастухам ночью у костра и говорит слова из Евангелия от Луки. " +
            "А потом ребёнку нужно восстановить Благую весть — вписать пропущенные слова " +
            "в библейский стих. Услышать то, что услышали пастухи, и запомнить самую " +
            "радостную новость в истории."
    },

    /* ==================== ИНТЕРАКТИВЫ ==================== */

    {
        id: "manual-1",
        title: "Инструкция к жизни 1.0",
        category: "interactive",
        type: "урок",
        theme: "Ветхий и Новый Завет",
        themes: ["Ветхий Завет", "Новый Завет"],
        series: "Вовчик",
        access: "free",
        cover: "assets/covers/manual-1.png",
        url: "manual-1/",
        description:
            "Вовчику подарили компьютер — и он задумался: если у техники есть инструкция, " +
            "есть ли она у человека? Открыв библейское приложение, он находит ответы о том, " +
            "кто мы и Кем созданы. Короткая версия — полная в проекте 2.0."
    },

    {
        id: "manual-2",
        title: "Инструкция к жизни 2.0",
        category: "interactive",
        type: "урок",
        theme: "Ветхий и Новый Завет",
        themes: ["Ветхий Завет", "Новый Завет"],
        series: "Вовчик",
        access: "free",
        cover: "assets/covers/manual-2.png",
        url: "manual-2/",
        description:
            "Тот же путь, но глубже: Вовчик открывает игру и мессенджер, вспоминает слова папы " +
            "и закрывает их, а потом открывает Библию. О том, кто мы, зачем мы здесь " +
            "и где искать инструкцию к жизни."
    },

    {
        id: "God-s-distances",
        title: "Божьи расстояния",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        series: "Вовчик",
        access: "free",
        cover: "assets/covers/God-s-distances.png",
        url: "God-s-distances/",
        description:
            "Путешествие от космоса до сердца: высота неба, ширина света и близость Отца. " +
            "Три стиха Псалма 102 — о безмерности милости, безвозвратности прощения " +
            "и личной любви Бога."
    },

    {
        id: "five-loaves-of-bread",
        title: "Накорми с Иисусом!",
        category: "interactive",
        type: "квест",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/five-loaves-of-bread.png",
        url: "five-loaves-of-bread/",
        description:
            "Чудо насыщения пяти тысяч — своими руками. Помоги Христу организовать заботу, " +
            "найди тех, кому нужна помощь, и доверь Ему свои «пять хлебов и две рыбки»."
    },

    {
        id: "choose-a-palette",
        title: "Раскрась Истории Христа: Выбери палитру!",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/choose-a-palette.png",
        url: "choose-a-palette/",
        description:
            "Какая палитра подойдёт картине с одной-единственной невзрачной краской? " +
            "Путь к смыслу, который ведёт к простоте Креста, где заключена вся сила (1 Кор. 1:18)."
    },

    {
        id: "reach-for-the-sky",
        title: "Достань до неба",
        category: "interactive",
        type: "урок",
        theme: "Ветхий и Новый Завет",
        themes: ["Ветхий Завет", "Новый Завет"],
        access: "free",
        cover: "assets/covers/reach-for-the-sky.png",
        url: "reach-for-the-sky/",
        description:
            "Люди строили башни, ракеты и философские системы, чтобы достать до неба. " +
            "А что, если секрет в другом? Короткий путь к тому, как небо само спустилось к нам."
    },

    {
        id: "where-is-adam",
        title: "Где Адам?",
        category: "interactive",
        type: "квест",
        theme: "Ветхий Завет",
        access: "paid",
        cover: "assets/covers/where-is-adam.png",
        url: "find-Adam/",
        buyUrl: "podpiska/",
        description:
            "Отправляемся в Эдемский сад, собираем пазл и находим Адама. А потом разбираемся: " +
            "почему он спрятался, можно ли скрыться от Бога и что делать, когда сам ошибаешься."
    },

    {
        id: "come-to-me",
        title: "Придите ко Мне",
        category: "interactive",
        type: "история",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/come-to-me.png",
        url: "come-to-me/",
        description:
            "Слайдер-история по словам Христа: «Придите ко Мне все труждающиеся и обременённые, " +
            "и Я успокою вас» (Мф. 11:28). Потяните ползунок вправо — и увидите, как Христос " +
            "обнимает уставшего путника."
    },

    {
        id: "The-clouds-over-Job",
        title: "Расчисти тучи над Иовом",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/The-clouds-over-Job.png",
        url: "The-clouds-over-Job/",
        description:
            "Небо Иова затянули тучи боли и чужих советов. Помогите ему их развеять — " +
            "и увидеть, что стало настоящей надеждой, когда кончились все слова."
    },

    {
        id: "remember-the-gospel",
        title: "Напоминание Павла",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "paid",
        cover: "assets/covers/remember-the-gospel.png",
        url: "gospel/",
        buyUrl: "podpiska/",
        description:
            "Павел писал письма в разные города, но в одном напомнил самое важное. " +
            "Собери слово из девяти свитков и узнай, что стоит за ним — " +
            "три главных события (1 Кор. 15:1–4)."
    },

    {
        id: "words-of-salvation",
        title: "Слова спасения",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/words-of-salvation.png",
        url: "words-of-salvation/",
        description:
            "Дом Корнилия: человек, который делал много добрых дел, молился и помогал бедным. " +
            "Но ему нужны были слова, которые приносят спасение. " +
            "Восстанови последовательность проповеди Петра."
    },

    {
        id: "a-broken-heart",
        title: "Разбитое сердце",
        category: "interactive",
        type: "урок",
        theme: "Ветхий и Новый Завет",
        themes: ["Ветхий Завет", "Новый Завет"],
        access: "free",
        cover: "assets/covers/a-broken-heart.png",
        url: "a-broken-heart/",
        description:
            "Обида, потеря, страх или одиночество разбивают сердце — и кажется, что его не склеить. " +
            "Собери сердце из осколков и увидишь, что Иисус рядом и исцеляет " +
            "(Ис. 61:1, Иер. 18:4, Пс. 33:19, Мф. 11:28)."
    },

    {
        id: "names-of-god",
        title: "Имена Бога",
        category: "interactive",
        type: "карточки",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/names-of-god.png",
        url: "names-of-god/",
        description:
            "15 карточек, которые открывают характер Творца через Его имена: Адонай, " +
            "Эль Шаддай, Иегова-Рафа, Иегова-Шалом. За каждым именем — обещание и глубокий смысл."
    },

    {
        id: "family-harvest",
        title: "Семейный урожай",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/family-harvest.png",
        url: "family-harvest/",
        description:
            "Поле, которое нужно подготовить к севу: камни, сорняки и птицы мешают урожаю. " +
            "Семейный интерактив, где у папы, мамы и ребёнка своя задача — " +
            "и общий вывод в конце."
    },

    {
        id: "psalm1-two-ways",
        title: "Псалом 1. Два пути",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/psalm1-two-ways.png",
        url: "psalm1-two-ways/",
        description:
            "Один из самых важных отрывков Писания показывает два пути: жизни и гибели. " +
            "Наблюдаем за текстом, сравниваем и понимаем, что значит " +
            "«быть как дерево, посаженное у воды»."
    },

    {
        id: "rock-star-david",
        title: "Рок-звезда по имени Давид",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/rock-star-david.png",
        url: "rock-star-david/",
        description:
            "Для подростков, которым Библия кажется скучной. Анимация-разговор папы и сына, " +
            "два интерактива с поиском слов в Писании и неожиданный вывод: " +
            "Давид был настоящим виртуозом."
    },

    {
        id: "The-Bible-about-Me",
        title: "О ком говорят Писания?",
        category: "interactive",
        type: "урок",
        theme: "Ветхий и Новый Завет",
        themes: ["Ветхий Завет", "Новый Завет"],
        access: "free",
        cover: "assets/covers/The-Bible-about-Me.png",
        url: "The-Bible-about-Me/",
        description:
            "Вместе с Кристиной исследуем слова Иисуса из Ин. 5:39: «Исследуйте Писания… " +
            "они свидетельствуют о Мне». Найдём Христа в четырёх местах Ветхого Завета."
    },

    {
        id: "jesus-is-lord-verses",
        title: "Иисус Христос — Господь",
        category: "interactive",
        type: "карточки",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/jesus-is-lord-verses.png",
        url: "jesus-is-lord-verses/",
        description:
            "8 карточек с самыми ясными стихами Нового Завета о том, что Иисус — Бог. " +
            "Нажмите на карточку — она перевернётся, и вы прочитаете сам стих."
    },

    {
        id: "jeremiah",
        title: "Подними Иеремию",
        category: "interactive",
        type: "квиз",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/jeremiah.png",
        url: "jeremiah/",
        description:
            "Готов поднять Иеремию из ямы? Каждый правильный ответ — шаг наверх. " +
            "Так Библия учит практичному милосердию: увидеть нужду, собрать команду " +
            "и реально помочь."
    },

    {
        id: "he-came",
        title: "Он пришёл…",
        category: "interactive",
        type: "карточки",
        theme: "Новый Завет",
        access: "free",
        cover: "assets/covers/he-came.png",
        url: "he-came/",
        description:
            "Зачем Он пришёл? В Писании много ответов, и они открывают Его цель, миссию и сердце. " +
            "10 стихов-ключей: нажмите на карточку — увидите полный текст."
    },

    /* ============ ПЛАТНЫЕ ИНТЕРАКТИВЫ (Boosty) ============ */

    {
        id: "paul-first-journey",
        title: "Первое путешествие Павла",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "paid",
        cover: "assets/covers/paul-first-journey.png",
        url: "https://ykazateli.com/paul-first-journey/",
        buyUrl: "podpiska/",
        description:
            "Интерактивная карта первого путешествия Павла и Варнавы: 9 городов. " +
            "Нажимайте точки по порядку — узнаете, что происходило в каждом городе, " +
            "какой стих с этим связан и что это значит для нас."
    },

    {
        id: "paul-second-journey",
        title: "Второе путешествие Павла",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "paid",
        cover: "assets/covers/paul-second-journey.png",
        url: "https://ykazateli.com/paul-second-journey/",
        buyUrl: "podpiska/",
        description:
            "Второе путешествие — на этот раз Евангелие достигает Европы. " +
            "10 городов от Антиохии до Коринфа: что происходило в каждом " +
            "и какой стих с этим связан."
    },

    {
        id: "paul-third-journey",
        title: "Третье путешествие Павла",
        category: "interactive",
        type: "урок",
        theme: "Новый Завет",
        access: "paid",
        cover: "assets/covers/paul-third-journey.png",
        url: "https://ykazateli.com/paul-third-journey/",
        buyUrl: "podpiska/",
        description:
            "Третье, самое длинное путешествие: центром служения стал Ефес, где Павел " +
            "пробыл около трёх лет. 10 мест от Антиохии до Иерусалима — города и регионы " +
            "со стихами и выводами."
    },

    {
        id: "six-days-of-wisdom",
        title: "Шесть дней мудрости",
        category: "interactive",
        type: "урок",
        theme: "Ветхий Завет",
        access: "paid",
        cover: "assets/covers/six-days-of-wisdom.png",
        url: "https://ykazateli.com/six-days-of-wisdom/",
        buyUrl: "podpiska/",
        description:
            "Шесть наглядных уроков о сотворении мира (Бытие 1) под одной ссылкой: " +
            "свет без солнца, твердь, питание всего живого, Владыка Вселенной, " +
            "жизнь в воде и в небе, венец творения. С Вовчиком, стихами и вопросами " +
            "для детей, подростков и взрослых."
    },

    /* ==================== ИГРЫ ==================== */

    {
        id: "rozhdestvo-puzzle",
        title: "Интерактивные пазлы: «С Рождеством!»",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-16",
        cover: "assets/covers/rozhdestvo-puzzle.png",
        url: "rozhdestvo-puzzle/",
        buyUrl: "podpiska/",
        description:
            "Пазлы «С Рождеством!»: собери рождественскую картину из кусочков прямо в браузере."
    },

    {
        id: "blagoveshchenie",
        title: "Интерактивная раскраска: «Благовещение» (Луки 1:31)",
        category: "games",
        type: "раскраска",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-16",
        cover: "assets/covers/blagoveshchenie.png",
        url: "blagoveshchenie/",
        buyUrl: "podpiska/",
        description:
            "Интерактивная раскраска «Благовещение»: нажимайте на области — они закрашиваются " +
            "выбранным цветом, результат можно сохранить. Ангел возвещает Марии: «…родишь Сына, " +
            "и наречёшь Ему имя: Иисус» (Луки 1:31)."
    },

    {
        id: "volhv-puzzle",
        title: "Пазлы: «Волхвы и звезда»",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/volhv-puzzle.png",
        url: "volhv-puzzle/",
        description:
            "Пазлы «Волхвы и звезда»: собери картину из кусочков прямо в браузере. " +
            "Тот же сюжет, что и в пятнашках, — но здесь детали можно перетаскивать."
    },

    {
        id: "volhv-puzzle-3x3",
        title: "Пятнашки: «Волхвы и звезда» (3×3)",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/volhv-puzzle-3x3.png",
        url: "volhv-puzzle-3x3/",
        buyUrl: "podpiska/",
        description:
            "Пятнашки из 9 кусочков: передвигая фрагменты, собери картину «Волхвы и звезда». " +
            "Простой уровень — удобно начинать с младшими. На победе — стих: «Увидев же звезду, " +
            "они возрадовались радостью весьма великою» (Матф. 2:10)."
    },

    {
        id: "volhv-puzzle-4x4",
        title: "Пятнашки: «Волхвы и звезда» (4×4)",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/volhv-puzzle-4x4.png",
        url: "volhv-puzzle-4x4/",
        buyUrl: "podpiska/",
        description:
            "Пятнашки из 16 кусочков: собери ту же картину «Волхвы и звезда», но сложнее — " +
            "для тех, кто уже прошёл простой уровень. На победе — стих: «Увидев же звезду, " +
            "они возрадовались радостью весьма великою» (Матф. 2:10)."
    },

    {
        id: "kazni-egipet",
        title: "Казни над Египтом",
        category: "games",
        type: "игра",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/kazni-egipet.png",
        url: "kazni-egipet/",
        buyUrl: "podpiska/",
        description:
            "Помнишь десять казней египетских? Меморина: 20 карточек — 10 пар. Найди все пары " +
            "за 55 секунд и вспомни, что Бог сделал, чтобы вывести Свой народ из Египта."
    },

    {
        id: "find-the-star",
        title: "Найди Вифлеемскую звезду",
        category: "games",
        type: "игра",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/find-the-star.png",
        url: "find-the-star/",
        description:
            "Волхвы смотрят на небо, но звёзд слишком много — они мешают найти ту " +
            "самую. Погаси лишние звёзды по порядку: от самой маленькой (4 луча) " +
            "до самой большой (11 лучей). Звёзды перемешаны, поэтому придётся считать, " +
            "а не кликать наугад. Когда все лишние погашены, зажигается Вифлеемская " +
            "звезда, звучит музыка и появляется стих."
    },

    {
        id: "christmas-puzzle",
        title: "Рождественский пазл",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-puzzle.png",
        url: "christmas-puzzle/",
        description:
            "Соберите картину первой рождественской ночи — и вспомните события " +
            "той ночи вместе с детьми. Спокойная игра на 10 минут, после которой " +
            "легко поговорить о главном."
    },

    {
        id: "maria-and-angel",
        title: "Мария и Ангел",
        category: "games",
        type: "раскраска",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/maria-and-angel.png",
        url: "maria-and-angel/",
        description:
            "Раскраска по евангельской истории Благовещения: ангел приносит Марии весть " +
            "о рождении Иисуса. Внизу — стих: «Не бойся, Мария, ибо Ты обрела благодать " +
            "у Бога» (Луки 1:30-31)."
    },

    {
        id: "pastukhi",
        title: "Ангел и пастухи",
        category: "games",
        type: "раскраска",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/pastukhi.png",
        url: "pastukhi/",
        file: "assets/appliques/pastukhi.pdf",
        buyUrl: "podpiska/",
        description:
            "Раскраска по рождественской истории: пастухам является ангел с вестью " +
            "о рождении Спасителя. Ребёнок сам выбирает цвета и шаг за шагом оживляет " +
            "сцену, а внизу читает стих: «Сегодня родился вам в городе Давидовом " +
            "Спаситель» (Луки 2:11). В комплекте — PDF той же раскраски: её можно " +
            "распечатать и раскрашивать руками."
    },

    {
        id: "feeding-5000",
        title: "Насыщение 5000",
        category: "games",
        type: "пазл",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/feeding-5000.png",
        url: "feeding-5000/",
        description:
            "Пазл по чуду насыщения пяти тысяч. Собери сцену и вспомни: " +
            "малое в руках Христа становится достаточным для всех."
    },

    {
        id: "rozdestvo",
        title: "Рождественская раскраска",
        category: "games",
        type: "раскраска",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/rozdestvo.png",
        url: "rozdestvo/",
        description:
            "Онлайн-раскраска со Святым семейством, мозаикой и Вифлеемской звездой. " +
            "Ребёнок сам выбирает цвета и раскрашивает историю Рождества прямо на экране. " +
            "Готовую работу можно скачать."
    },

    {
        id: "i-am-the-vine",
        title: "Я Есмь Лоза",
        category: "games",
        type: "пазл",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/i-am-the-vine.png",
        url: "i-am-the-vine/",
        description:
            "Пазлы по словам Христа «Я есмь Лоза, а вы — ветви». Собери картину " +
            "и поговори о том, что плод приносит только тот, кто остаётся в Нём."
    },

    {
        id: "Jesus-and-Samaritan",
        title: "Иисус и Самарянка",
        category: "games",
        type: "раскраска",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/Jesus-and-Samaritan.png",
        url: "Jesus-and-Samaritan/",
        description:
            "Раскраска по истории встречи Иисуса с самарянкой у колодца. " +
            "Ребёнок сам выбирает цвета и оживляет сцену, где Христос даёт воду живую."
    },

    {
        id: "solomon-prayer",
        title: "Молитва Соломона",
        category: "games",
        type: "пазл",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/solomon-prayer.png",
        url: "solomon-prayer/",
        description:
            "Пазл по молитве Соломона: собери картину и вспомни, что мудрость начинается " +
            "с просьбы о сердце, способном различать добро и зло."
    },

    {
        id: "christmas-garland",
        title: "Рождественская гирлянда",
        category: "games",
        type: "игра",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/christmas-garland.png",
        url: "christmas-garland/",
        description:
            "Живая интерактивная открытка: четыре ряда картинок на прищепках. " +
            "Нажмите на ряд — персонажи заиграют красками, начнут покачиваться, " +
            "а зазвучит рождественская мелодия."
    },

    {
        id: "david-saves-sheep",
        title: "Давид спасает овечку",
        category: "games",
        type: "пазл",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/david-saves-sheep.png",
        url: "david-saves-sheep/",
        description:
            "Пазл о юном Давиде-пастухе, который не побоялся защитить овечку. " +
            "Собери картину и поговори о смелости и заботе."
    },

    {
        id: "good-shepherd",
        title: "Добрый Пастырь",
        category: "games",
        type: "раскраска",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/good-shepherd.png",
        url: "good-shepherd/",
        description:
            "Раскраска о Добром Пастыре, Который знает Своих овец по имени. " +
            "Выбери цвета и раскрась историю о заботе и защите."
    },

    {
        id: "david-and-goliath",
        title: "Давид и Голиаф",
        category: "games",
        type: "пазл",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/david-and-goliath.png",
        url: "david-and-goliath/",
        description:
            "Пазл о поединке Давида и Голиафа. Собери картину и поговори о том, " +
            "что победа приходит не от силы, а от Бога."
    },

    {
        id: "christmas-patches",
        title: "Рождественские заплатки",
        category: "games",
        type: "игра",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/christmas-patches.png",
        url: "christmas-patches/",
        description:
            "Рождественская игра-«заплатки»: подбери недостающие фрагменты к картинкам " +
            "и собери историю Рождества целиком."
    },

    {
        id: "day-of-harvest",
        title: "День Жатвы: пазлы",
        category: "games",
        type: "пазл",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/day-of-harvest.png",
        url: "day-of-harvest/",
        description:
            "Пазлы о жатве. Собери картины и поговори о труде, времени " +
            "и о том, кто посылает делателей."
    },

    {
        id: "coloring-joseph",
        title: "Сон Фараона",
        category: "games",
        type: "раскраска",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/coloring-joseph.png",
        url: "coloring-joseph/",
        description:
            "Раскраска по сну фараона, который истолковал Иосиф. История о том, " +
            "как Бог даёт мудрость и ведёт через трудные времена."
    },

    {
        id: "parable-of-the-sower",
        title: "Притча о сеятеле",
        category: "games",
        type: "пазл",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/parable-of-the-sower.png",
        url: "parable-of-the-sower/",
        description:
            "Пазлы по притче о сеятеле. Собери сцену и поговори о почве сердца — " +
            "какое слово даёт плод, а какое заглушается."
    },

    {
        id: "heroes-of-faith",
        title: "Герои веры: Подвиг",
        category: "games",
        type: "игра",
        theme: "Вера",
        access: "free",
        cover: "assets/covers/heroes-of-faith.png",
        url: "heroes-of-faith/",
        description:
            "Игра о героях веры: пройди подвиг и вспомни людей, которые доверяли Богу " +
            "в самых трудных обстоятельствах."
    },

    {
        id: "prodigal-son",
        title: "Возвращение блудного сына",
        category: "games",
        type: "пазл",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/prodigal-son.png",
        url: "prodigal-son/",
        description:
            "Пазлы по притче о блудном сыне. Собери историю возвращения " +
            "и вспомни, что отец ждёт и прощает."
    },

    {
        id: "coloring",
        title: "День Жатвы: раскраска",
        category: "games",
        type: "раскраска",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/coloring.png",
        url: "coloring/",
        description:
            "Раскраска о жатве: поле, колосья и труд. Подходит для урока о том, " +
            "что жатвы много, а делателей мало."
    },

    {
        id: "bible-puzzle-easy",
        title: "Библейские пятнашки «Иисус — добрый пастырь»",
        category: "games",
        type: "пазл",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/bible-puzzle-easy.png",
        url: "bible-puzzle-easy/",
        description:
            "Пятнашки из 9 кусочков: передвигая фрагменты, собери картину «Иисус — добрый пастырь». " +
            "Простой уровень — удобно начинать с младшими."
    },

    {
        id: "bible-memory",
        title: "Библейская меморина (найди пару)",
        category: "games",
        type: "игра",
        theme: "Библия",
        access: "free",
        cover: "assets/covers/bible-memory.png",
        url: "bible-memory/",
        description:
            "Меморина: переворачивай карточки и находи одинаковые пары. " +
            "Тренирует внимание и память, а заодно знакомит с библейскими образами."
    },

    {
        id: "bible-puzzle-hard",
        title: "Библейские пятнашки «Всё могу в укрепляющем меня Иисусе»",
        category: "games",
        type: "пазл",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/bible-puzzle-hard.png",
        url: "bible-puzzle-hard/",
        description:
            "Пятнашки из 16 кусочков: собери картину со словами «Всё могу в укрепляющем меня Иисусе». " +
            "Уровень сложнее — для тех, кто уже прошёл простой."
    },

    {
        id: "bible-puzzle-christmas",
        title: "Библейские пятнашки «Рождество»",
        category: "games",
        type: "пазл",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/bible-puzzle-christmas.png",
        url: "rozdesvo_15/",
        buyUrl: "podpiska/",
        description:
            "Пятнашки из 9 кусочков: передвигая фрагменты, собери картину «Рождество». " +
            "В награду — стих: «Родился вам в городе Давидовом Спаситель!» (Луки 2:11)."
    },

    {
        id: "christmas-memo",
        title: "Рождественская меморина",
        category: "games",
        type: "игра",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/christmas-memo.png",
        url: "christmas-memo/",
        description:
            "Классическое «Мемори»: находи пары карточек, за рубашками которых скрыта история " +
            "Рождества — Мария, Иосиф, Младенец в яслях, Ангел, пастух, волхв, звезда и хлев. " +
            "У вас 60 секунд, чтобы найти все 8 пар."
    },

    /* ==================== АППЛИКАЦИИ ==================== */

    {
        id: "born-a-son",
        title: "Родит Сына Иисуса",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-15",
        cover: "assets/covers/born-a-son.png",
        video: "assets/videos/born-a-son.mp4",
        file: "assets/appliques/born-a-son.pdf",
        buyUrl: "podpiska/",
        description:
            "Рождественская аппликация по словам Ангела Иосифу: «Родит же Сына, и наречёшь Ему имя " +
            "Иисус, ибо Он спасёт людей Своих от грехов их» (Матфея 1:21). В наборе — видео-пример " +
            "сборки и PDF (2 страницы: цветной и чёрно-белый вариант)."
    },

    {
        id: "shepherds-and-angel",
        title: "Пастухи и Ангел",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-15",
        cover: "assets/covers/shepherds-and-angel.png",
        video: "assets/videos/shepherds-and-angel.mp4",
        file: "assets/appliques/shepherds-and-angel.pdf",
        buyUrl: "podpiska/",
        description:
            "Рождественская аппликация: Ангел возвещает пастухам радостную весть — «Слава в вышних " +
            "Богу, и на земле мир, в человецех благоволение» (Луки 2:14). В наборе — видео-пример " +
            "сборки и PDF (одна страница для печати)."
    },

    {
        id: "living-water",
        title: "Живая вода",
        category: "applique",
        type: "видео-аппликация",
        theme: "Жизнь Иисуса",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-15",
        cover: "assets/covers/living-water.png",
        video: "assets/videos/living-water.mp4",
        file: "assets/appliques/living-water.pdf",
        buyUrl: "podpiska/",
        description:
            "Аппликация по истории о самарянке у колодца: Иисус сказал ей: «Кто будет пить воду, " +
            "которую Я дам ему, тот не будет жаждать вовек; но вода, которую Я дам ему, сделается " +
            "в нём источником воды, текущей в жизнь вечную» (Иоанна 4:14). В наборе — видео-пример " +
            "сборки и PDF (2 страницы: цветной и чёрно-белый вариант)."
    },

    {
        id: "born-savior",
        title: "Ныне родился вам Спаситель",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-14",
        cover: "assets/covers/born-savior.png",
        video: "assets/videos/born-savior.mp4",
        buyUrl: "podpiska/",
        files: [
            { label: "Цветной вариант", path: "assets/appliques/born-savior-color.pdf" },
            { label: "Чёрно-белый вариант", path: "assets/appliques/born-savior-bw.pdf" }
        ],
        description:
            "Аппликация к Рождеству: ангелы и пастухи, которым Ангел возвестил: «Ныне родился вам " +
            "в городе Давидовом Спаситель, Который есть Христос Господь» (Лука 2:11). В наборе — " +
            "видео-пример сборки и PDF (2 файла по 2 страницы: цветной и чёрно-белый вариант)."
    },

    {
        id: "faith-saved-you",
        title: "Вера твоя спасла тебя",
        category: "applique",
        type: "видео-аппликация",
        theme: "Жизнь Иисуса",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-14",
        cover: "assets/covers/faith-saved-you.png",
        video: "assets/videos/faith-saved-you.mp4",
        file: "assets/appliques/faith-saved-you.pdf",
        buyUrl: "podpiska/",
        description:
            "Аппликация по евангельской истории: женщина, много лет страдавшая кровотечением, " +
            "прикоснулась к одежде Иисуса — и получила исцеление. «Дщерь! вера твоя спасла тебя; " +
            "иди в мире и будь здорова от болезни твоей» (Марка 5:34). В наборе — видео-пример " +
            "сборки и PDF (2 страницы: цветной и чёрно-белый вариант)."
    },

    {
        id: "plagues-cards",
        title: "Казни над Египтом",
        category: "applique",
        type: "набор",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/plagues-cards.png",
        file: "assets/appliques/plagues-cards.pdf",
        buyUrl: "podpiska/",
        description:
            "Десять карточек-казней египетских с иллюстрациями и местами Писания (Исход 7–12). " +
            "Одна страница для печати: разрежьте карточки — и разбирайте историю Исхода."
    },

    {
        id: "fiery-furnace",
        title: "Седрах, Мисах и Авденаго + Сын Божий",
        category: "applique",
        type: "видео-аппликация",
        theme: "Ветхий Завет",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/fiery-furnace.png",
        video: "assets/videos/fiery-furnace.mp4",
        file: "assets/appliques/fiery-furnace.pdf",
        buyUrl: "podpiska/",
        description:
            "Седрах, Мисах и Авденаго не поклонились истукану — и были брошены в огненную печь. " +
            "Но в пламени с ними был четвёртый — Сын Божий. Собери аппликацию и подуй в трубочку: " +
            "«пламя» из мишуры поднимется вокруг них. «Вот, я вижу четырёх мужей несвязанных, " +
            "ходящих среди огня, и нет им вреда; и вид четвёртого подобен Сыну Божию» " +
            "(Даниил 3:25). В комплекте — PDF (две страницы: персонажи и огонь) и видео-инструкция."
    },

    {
        id: "builders",
        title: "Строители",
        category: "applique",
        type: "видео-аппликация",
        theme: "Притчи",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/builders.png",
        video: "assets/videos/builders.mp4",
        file: "assets/appliques/builders.pdf",
        buyUrl: "podpiska/",
        description:
            "Притча о двух строителях: один построил дом на камне, другой — на песке. " +
            "Собери аппликацию и проверь: поставь бумажный дом на песок — и он упадёт, " +
            "а на камне — устоит. «...кто слушает слова Мои сии и исполняет их, уподобится " +
            "мужу благоразумному, который построил дом свой на камне» (Матфея 7:24). " +
            "В комплекте — PDF (две страницы, дома на выбор) и видео-инструкция."
    },

    {
        id: "baptism-of-jesus",
        title: "Крещение Иисуса",
        category: "applique",
        type: "видео-аппликация",
        theme: "Жизнь Иисуса",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/baptism-of-jesus.png",
        video: "assets/videos/baptism-of-jesus.mp4",
        file: "assets/appliques/baptism-of-jesus.pdf",
        buyUrl: "podpiska/",
        description:
            "Иоанн крестит Иисуса в Иордане. Собери аппликацию и потяни облака в стороны — " +
            "они разойдутся, и из-под них спустится голубь. Наглядный урок о крещении Иисуса: " +
            "«...увидел Духа Божия, Который сходил, как голубь» (Матфея 3:16). " +
            "В комплекте — PDF для печати и видео-инструкция."
    },

    {
        id: "angels-worksheet",
        title: "Кому что сказал Ангел",
        category: "applique",
        type: "задание",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/angels-worksheet.png",
        files: [
            { label: "Скачать: цветной", path: "assets/appliques/angels-worksheet-color.pdf" },
            { label: "Скачать: чёрно-белый", path: "assets/appliques/angels-worksheet-bw.pdf" }
        ],
        description:
            "Рабочий лист по мотивам интерактива «Что сказали Ангелы?»: впиши имена тех, " +
            "к кому обращался Ангел, " +
            "и подумай, почему каждому из них было сказано: «Не бойся!» Два варианта печати: " +
            "цветной и чёрно-белый (для раскрашивания)."
    },

    {
        id: "jonah-whale",
        title: "Иона в чреве кита",
        category: "applique",
        type: "видео-аппликация",
        theme: "Пророки",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/jonah-whale.png",
        video: "assets/videos/jonah-whale.mp4",
        files: [
            { label: "Скачать: лист 1 — основа", path: "assets/appliques/jonah-whale-1.pdf" },
            { label: "Скачать: лист 2 — рыба", path: "assets/appliques/jonah-whale-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Морское дно, водоросли и Иона. Вырежи большую рыбу, сложи её гармошкой по прорезям " +
            "и приклей поверх Ионы. Потянешь за хвост — рыба растянется, и внутри покажется Иона. " +
            "Наглядный урок о том, что от Бога не убежать: Иона был во чреве кита три дня и три " +
            "ночи и молился там (Иона 2:1-2; Матфея 12:40)."
    },

    {
        id: "loaves-and-fishes",
        title: "Умножение хлебов",
        category: "applique",
        type: "видео-аппликация",
        theme: "Жизнь Иисуса",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/loaves-and-fishes.png",
        video: "assets/videos/loaves-and-fishes.mp4",
        file: "assets/appliques/loaves-and-fishes.pdf",
        buyUrl: "podpiska/",
        description:
            "Иисус и мальчик, у которого пять хлебов и две рыбы. Полоска с хлебами и рыбами " +
            "вставляется в прорезь корзины в руках Христа — и её можно двигать снова и снова: " +
            "хлебы и рыбы всё прибывают, как в тот день на склоне горы. Наглядный урок о чуде " +
            "насыщения пяти тысяч (Иоанна 6:1-14). В комплекте — PDF для печати и видео-инструкция."
    },

    {
        id: "nativity-stable",
        title: "Рождественский хлев",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "free",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/nativity-stable.png",
        video: "assets/videos/nativity-stable.mp4",
        file: "assets/appliques/nativity-stable.pdf",
        description:
            "Рождественский хлев: вырежи и сложи по прорези — и хлев встанет во весь рост. " +
            "На площадке перед ним размещаются Мария и Иосиф, Младенец в яслях, вол и осёл, " +
            "а сверху — Вифлеемская звезда. Объёмная сцена Рождества, которую ребёнок " +
            "собирает сам."
    },

    {
        id: "christmas-flags",
        title: "Рождественские флажки",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-flags.png",
        video: "assets/videos/christmas-flags.mp4",
        files: [
            { label: "Скачать: лист 1 — флажки", path: "assets/appliques/christmas-flags-1.pdf" },
            { label: "Скачать: лист 2 — флажки", path: "assets/appliques/christmas-flags-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Рождественские флажки: вырежи, продень верёвочку — и укрась дом к празднику. " +
            "Шесть флажков с историей Рождества: Мария и Иосиф с Младенцем, пастухи, волхвы, " +
            "звезда, стих «Ибо ныне родился вам в городе Давидовом Спаситель» (Луки 2:11) " +
            "и ясли. В комплекте — два листа для печати и короткое видео-инструкция."
    },

    {
        id: "isaiah-scroll",
        title: "Свиток пророка Исаии",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/isaiah-scroll.png",
        video: "assets/videos/isaiah-scroll.mp4",
        files: [
            { label: "Лист 1: статичная часть", path: "assets/appliques/isaiah-scroll-1.pdf" },
            { label: "Лист 2: свиток", path: "assets/appliques/isaiah-scroll-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Потяни за свиток — и из него появляется пророчество: «Ибо младенец " +
            "родился нам — Сын дан нам» (Исаия 9:6), а следом его исполнение " +
            "в Вифлееме. Наглядный урок о том, что Бог держит Свои обещания: сказал " +
            "за 700 лет до Рождества — и исполнил. В комплекте — два листа для печати " +
            "и короткое видео, как собрать."
    },

    {
        id: "emmanuel",
        title: "Свиток: Еммануил",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/emmanuel.png",
        video: "assets/videos/emmanuel.mp4",
        files: [
            { label: "Лист 1: статичная часть", path: "assets/appliques/emmanuel-1.pdf" },
            { label: "Лист 2: свиток", path: "assets/appliques/emmanuel-2.pdf" },
            { label: "Цветной вариант", path: "assets/appliques/emmanuel-color.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Свиток пророка Исаии о рождении Мессии: потяни за полоску — и появится " +
            "пророчество «Се, Дева во чреве приимет и родит Сына, и нарекут имя Ему: " +
            "Еммануил» (Исаия 7:14), а следом его исполнение (Матфея 1:23). " +
            "Еммануил значит «с нами Бог»: Бог не остался на небесах — Он пришёл. " +
            "Два листа для чёрно-белой печати, цветной вариант и видео-инструкция."
    },

    {
        id: "scroll-bethlehem",
        title: "Свиток: Вифлеем",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/scroll-bethlehem.png",
        video: "assets/videos/scroll-bethlehem.mp4",
        files: [
            { label: "Лист 1: статичная часть", path: "assets/appliques/scroll-bethlehem-1.pdf" },
            { label: "Лист 2: свиток", path: "assets/appliques/scroll-bethlehem-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Свиток пророка Михея: потяни за полоску — и появится пророчество " +
            "«И ты, Вифлеем-Ефрафа... из тебя произойдёт Мне Тот, Который должен быть " +
            "Владыкою в Израиле» (Михей 5:2), а следом его исполнение: Иисус родился " +
            "в Вифлееме Иудейском (Матфея 2:1). Бог назвал город за 700 лет до события. " +
            "Два листа для чёрно-белой печати и видео-инструкция."
    },

    {
        id: "christmas-snowflake",
        title: "Рождественская снежинка",
        category: "applique",
        type: "видео-аппликация",
        theme: "Рождество",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/christmas-snowflake.png",
        video: "assets/videos/christmas-snowflake.mp4",
        files: [
            { label: "Лист 1: снежинка с контурами", path: "assets/appliques/christmas-snowflake-1.pdf" },
            { label: "Лист 2: персонажи для вырезания", path: "assets/appliques/christmas-snowflake-2.pdf" }
        ],
        buyUrl: "podpiska/",
        description:
            "Вырежи персонажей рождественской истории и вклей каждого в свой контур " +
            "на снежинке. Готовую снежинку можно повесить — получится украшение " +
            "с евангельским сюжетом и стихом: «Ибо ныне родился вам в городе Давидовом " +
            "Спаситель» (Луки 2:11). В комплекте — два листа для печати и короткое видео."
    },

    {
        id: "return-to-father",
        title: "Возвращение к Отцу",
        category: "applique",
        type: "видео-аппликация",
        theme: "Притчи",
        access: "paid",
        isNew: true,
        newUntil: "2027-01-11",
        cover: "assets/covers/return-to-father.png",
        video: "assets/videos/return-to-father.mp4",
        file: "assets/appliques/return-to-father.pdf",
        buyUrl: "podpiska/",
        description:
            "Отец стоит с распростёртыми руками, а сын приближается к нему, когда тянешь " +
            "за полоску — через прорезь в листе. Наглядный урок по притче о блудном сыне: " +
            "Бог ждёт и принимает возвращающегося (Луки 15:17-25). В комплекте — лист " +
            "для печати и короткое видео, как собрать."
    },

    {
        id: "clean-heart",
        title: "Чистое сердце",
        category: "applique",
        type: "видео-аппликация",
        theme: "Крест",
        access: "free",
        cover: "assets/covers/clean-heart.png",
        video: "assets/videos/clean-heart.mp4",
        files: [
            { label: "Лист 1: Голгофа и крест", path: "assets/appliques/clean-heart-1.pdf" },
            { label: "Лист 2: полоска с сердцем", path: "assets/appliques/clean-heart-2.pdf" }
        ],
        description:
            "Полоска с сердцем проходит сквозь прорези в кресте: чёрные кружки — грехи — " +
            "остаются на кресте, а сердце выходит чистым. Наглядный урок о том, что Христос " +
            "взял на Себя наши грехи. В комплекте — два листа для печати и короткое видео, " +
            "как это собрать."
    },

    {
        id: "adamieva",
        title: "Адам и Ева: Спрятались от Бога",
        category: "applique",
        type: "аппликация",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/adamieva.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/adamieva.pdf" }
        ],
        description:
            "Аппликация с заданиями по истории грехопадения. Дети вырезают фигурки первых людей, " +
            "спрятавшихся среди деревьев, и разбирают: можно ли укрыться от Бога " +
            "и что Он делает, когда мы ошиблись."
    },

    {
        id: "daniilvorvu",
        title: "Даниил в львином рву",
        category: "applique",
        type: "аппликация",
        theme: "Пророки",
        access: "free",
        cover: "assets/covers/daniilvorvu.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/daniilvorvu.pdf" }
        ],
        description:
            "Аппликация с заданиями по истории Даниила. Вырежи и собери сцену рва со львами " +
            "и поговори о верности Богу, которая не зависит от обстоятельств."
    },

    {
        id: "davidi",
        title: "Давид: картинки для вырезания",
        category: "applique",
        type: "набор",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/davidi.png",
        files: [
            { label: "Картинка 1", path: "assets/appliques/davidi1.pdf" },
            { label: "Картинка 2", path: "assets/appliques/davidi2.pdf" },
            { label: "Картинка 3", path: "assets/appliques/davidi3.pdf" }
        ],
        description:
            "Три изображения Давида в разных ситуациях на белом фоне — для вырезания, " +
            "аппликаций и оформления уроков о юном пастухе."
    },

    {
        id: "davidigoliaf",
        title: "Давид и Голиаф",
        category: "applique",
        type: "аппликация",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/davidigoliaf.png",
        files: [
            { label: "Вариант с цветным фоном", path: "assets/appliques/davidigoliaf1.pdf" },
            { label: "Вариант на белом фоне", path: "assets/appliques/davidigoliaf2.pdf" }
        ],
        description:
            "Аппликация с заданиями по истории поединка Давида и Голиафа. " +
            "Два варианта листа: с цветным фоном и на белом — для печати и вырезания."
    },

    {
        id: "dvadoma",
        title: "Два дома",
        category: "applique",
        type: "аппликация",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/dvadoma.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/dvadoma.pdf" }
        ],
        description:
            "Аппликация с заданиями по притче о двух строителях (Мф. 7:24–27). " +
            "Дети собирают дом на камне и дом на песке и разбирают, " +
            "что значит строить жизнь на Слове."
    },

    {
        id: "iona",
        title: "Иона",
        category: "applique",
        type: "аппликация",
        theme: "Пророки",
        access: "free",
        cover: "assets/covers/iona.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/iona.pdf" }
        ],
        description:
            "Аппликация с заданиями по истории Ионы: он во чреве кита, но молится (Иона 2:1). " +
            "Разговор о том, что от Бога не спрятаться и Он слышит даже оттуда."
    },

    {
        id: "iona-nabor",
        title: "Иона: картинки для вырезания",
        category: "applique",
        type: "набор",
        theme: "Пророки",
        access: "free",
        cover: "assets/covers/iona-nabor.png",
        files: [
            { label: "Картинка 1", path: "assets/appliques/iona1.pdf" },
            { label: "Картинка 2", path: "assets/appliques/iona2.pdf" },
            { label: "Картинка 3", path: "assets/appliques/iona3.pdf" }
        ],
        description:
            "Три изображения Ионы в разных ситуациях на белом фоне — для вырезания " +
            "и оформления урока о пророке."
    },

    {
        id: "jesus",
        title: "Иисус творит чудеса. Голгофский крест",
        category: "applique",
        type: "аппликация",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/jesus.png",
        files: [
            { label: "Вариант 1", path: "assets/appliques/jesus1.pdf" },
            { label: "Вариант 2", path: "assets/appliques/jesus2.pdf" }
        ],
        description:
            "Аппликация с заданиями о чудесах Христа и Его кресте. " +
            "Два варианта листа с разным фоном и набором картинок."
    },

    {
        id: "jesus-childhood",
        title: "История рождения и детства Иисуса",
        category: "applique",
        type: "набор",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/jesus-childhood.png",
        files: [
            { label: "Скачать хронологические картинки", path: "assets/appliques/jesus3.pdf" }
        ],
        description:
            "Хронологические картинки от Благовещения до крещения — можно вырезать " +
            "и выстроить всю историю по порядку."
    },

    {
        id: "pavel",
        title: "Апостол Павел",
        category: "applique",
        type: "аппликация",
        theme: "Апостолы",
        access: "free",
        cover: "assets/covers/pavel.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/pavel.pdf" }
        ],
        description:
            "Аппликация с заданиями об апостоле Павле: он сам, Библия, корабль, " +
            "карта путешествий, свиток и якорь. Собери сцену и расскажи о миссионерских путях."
    },

    {
        id: "rozdestvo-garland",
        title: "Рождественская гирлянда",
        category: "applique",
        type: "набор",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/rozdestvo-garland.png",
        files: [
            { label: "Образец (цветной)", path: "assets/appliques/rozdestvo.pdf" },
            { label: "Картинки для гирлянды", path: "assets/appliques/rozdestvo1.pdf" }
        ],
        description:
            "Образец цветной гирлянды и картинки для её сборки: вырежи, прикрепи " +
            "прищепками к верёвке и укрась рождественский уголок."
    },

    {
        id: "rozdestvo-cutouts",
        title: "Рождество: картинки для вырезания",
        category: "applique",
        type: "набор",
        theme: "Рождество",
        access: "free",
        cover: "assets/covers/rozdestvo-cutouts.png",
        files: [
            { label: "Цветные", path: "assets/appliques/rozdestvo2.pdf" },
            { label: "Чёрно-белые", path: "assets/appliques/rozdestvo3.pdf" }
        ],
        description:
            "Милые мультяшные картинки для вырезания — цветной и чёрно-белый вариант. " +
            "Подходят для аппликаций и раскрашивания."
    },

    {
        id: "samson",
        title: "Самсон",
        category: "applique",
        type: "аппликация",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/samson.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/samson.pdf" }
        ],
        description:
            "Аппликация с заданиями по истории Самсона. Собери сцену и поговори о силе, " +
            "данной Богом, и о том, как важно хранить верность."
    },

    {
        id: "samson-nabor",
        title: "Самсон: картинки для вырезания",
        category: "applique",
        type: "набор",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/samson-nabor.png",
        files: [
            { label: "Картинка 1", path: "assets/appliques/samson1.pdf" },
            { label: "Картинка 2", path: "assets/appliques/samson2.pdf" },
            { label: "Картинка 3", path: "assets/appliques/samson3.pdf" }
        ],
        description:
            "Три изображения Самсона в разных ситуациях на белом фоне — для вырезания " +
            "и оформления урока."
    },

    {
        id: "creationcube",
        title: "Кубик Блума: Сотворение мира",
        category: "applique",
        type: "поделка",
        theme: "Ветхий Завет",
        access: "free",
        cover: "assets/covers/creationcube.png",
        files: [
            { label: "Скачать развёртку куба", path: "assets/appliques/creationcube.pdf" }
        ],
        description:
            "Развёртка куба, которую нужно вырезать и склеить. На шести гранях — рисунки " +
            "о сотворении мира: шесть дней творения и день покоя. Готовый кубик удобно " +
            "бросать и отвечать на вопросы."
    },

    {
        id: "guesswomen",
        title: "Отгадай библейских женщин",
        category: "applique",
        type: "аппликация",
        theme: "Библия",
        access: "free",
        cover: "assets/covers/guesswomen.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/guesswomen.pdf" }
        ],
        description:
            "Игра-аппликация: по части изображения нужно догадаться, о ком речь, прочитать " +
            "вопрос и приклеить голову на место. Ева, Сарра, Руфь, Есфирь и Мария."
    },

    {
        id: "leviuda",
        title: "Лев из листьев",
        category: "applique",
        type: "поделка",
        theme: "Пророки",
        access: "free",
        cover: "assets/covers/leviuda.png",
        files: [
            { label: "Скачать инструкцию", path: "assets/appliques/leviuda.pdf" }
        ],
        description:
            "Поделка из осенних листьев: собери льва и вспомни слова Писания о Льве " +
            "от колена Иудина (Отк. 5:5) и о том, как лев защищает добычу (Ис. 31:4). " +
            "На листе — пошаговая инструкция."
    },

    {
        id: "seedcube",
        title: "Кубик Блума: Притча о сеятеле",
        category: "applique",
        type: "поделка",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/seedcube.png",
        files: [
            { label: "Скачать развёртку куба", path: "assets/appliques/seedcube.pdf" }
        ],
        description:
            "Куб-развёртка по притче о сеятеле (Мф. 13:1–23). На гранях — сеятель, птицы " +
            "у дороги, росток в камнях, колючки. Вырежи, склей и бросай: какая грань " +
            "выпадет, о той части притчи и говорим."
    },

    {
        id: "warrior",
        title: "Одень воина",
        category: "applique",
        type: "поделка",
        theme: "Основы веры",
        access: "free",
        cover: "assets/covers/warrior.png",
        files: [
            { label: "Скачать лист с заданием", path: "assets/appliques/warrior.pdf" }
        ],
        description:
            "Бумажная кукла-воин и набор снаряжения по Еф. 6:13–17: меч, щит, шлем, " +
            "броня истины. Вырежи и «одень» воина, разбирая, что значит каждое оружие."
    },

    {
        id: "weekbible",
        title: "Неделя с Библией",
        category: "applique",
        type: "задание",
        theme: "Библия",
        access: "free",
        cover: "assets/covers/weekbible.png",
        files: [
            { label: "Скачать рабочий лист", path: "assets/appliques/weekbible.pdf" }
        ],
        description:
            "Рабочий лист на семь дней: каждый день — короткое задание и стих. " +
            "Нарисуй светильник (Пс. 118:105), поделись игрушкой (Еф. 4:32), " +
            "назови три вещи, за которые благодарен (1 Фес. 5:18)."
    }

    /* ==================== /АППЛИКАЦИИ ==================== */

    /* -------- ШАБЛОН ДЛЯ НОВОГО МАТЕРИАЛА --------
    ,{
        id: "novyy-proekt",
        title: "Название проекта",
        category: "games",
        type: "пазл",
        theme: "Притчи",
        access: "free",
        cover: "assets/covers/novyy-proekt.png",
        url: "novyy-proekt/",
        description: "Что это и в чём польза для урока."
    }
    --------------------------------------------- */

];
