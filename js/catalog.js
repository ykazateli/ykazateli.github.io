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

    /* ==================== ИНТЕРАКТИВЫ ==================== */

    {
        id: "manual-1",
        title: "Инструкция к жизни 1.0",
        category: "interactive",
        type: "урок",
        theme: "Основы веры",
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
        theme: "Основы веры",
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
        theme: "Псалмы",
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
        theme: "Жизнь Иисуса",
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
        theme: "Крест",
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
        theme: "Основы веры",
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
        access: "free",
        cover: "assets/covers/where-is-adam.png",
        url: "where-is-adam/",
        description:
            "Отправляемся в Эдемский сад, собираем пазл и находим Адама. А потом разбираемся: " +
            "почему он спрятался, можно ли скрыться от Бога и что делать, когда сам ошибаешься."
    },

    {
        id: "come-to-me",
        title: "Придите ко Мне",
        category: "interactive",
        type: "история",
        theme: "Жизнь Иисуса",
        access: "free",
        cover: "assets/covers/come-to-me.png",
        url: "come-to-me/",
        description:
            "Слайдер-история по словам Христа: «Придите ко Мне все труждающиеся и обременённые, " +
            "и Я успокою вас» (Мф. 11:28). Потяните ползунок вправо — и увидите, как Христос " +
            "обнимает уставшего путника."
    },

    /* ==================== ИГРЫ ==================== */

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
        id: "christmas-garland",
        title: "Рождественская гирлянда",
        category: "games",
        type: "открытка",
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
    }

    /* ==================== АППЛИКАЦИИ ====================
       Когда пришлёте список — добавляем сюда блоки вида:

    ,{
        id: "apostol-pavel",
        title: "Апостол Павел",
        category: "applique",
        type: "аппликация",
        theme: "Апостолы",
        access: "free",
        cover: "assets/covers/apostol-pavel.png",
        file: "assets/appliques/apostol-pavel.pdf",
        description: "Набор для вырезания и склейки: апостол Павел, Библия, корабль, карта путешествий, якорь."
    }
       ==================================================== */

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
