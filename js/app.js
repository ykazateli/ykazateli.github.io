/* ============================================================
   «Указатели» — логика галереи
   Данные берутся из js/catalog.js (window.CATALOG)
   ============================================================ */

(function () {
    'use strict';

    // ---------- Подписи категорий ----------
    var CATEGORY_LABELS = {
        interactive: 'Интерактивы',
        games: 'Игры',
        applique: 'Аппликации'
    };

    // ---------- Порядок тем в фильтре ----------
    // Темы, которых здесь нет, добавятся в конец автоматически.
    var THEME_ORDER = [
        'Рождество', 'Пасха', 'Жизнь Иисуса', 'Притчи', 'Псалмы',
        'Ветхий Завет', 'Пророки', 'Апостолы', 'Вера', 'Крест',
        'Основы веры', 'Библия'
    ];

    // ---------- Состояние фильтров ----------
    var state = {
        category: 'all',
        type: 'all',
        theme: 'all',
        access: 'all',
        query: ''
    };

    // ---------- Элементы ----------
    var grid        = document.getElementById('grid');
    var empty       = document.getElementById('empty');
    var resultCount = document.getElementById('resultCount');
    var typeChips   = document.querySelector('[data-chips="type"]');
    var themeChips  = document.querySelector('[data-chips="theme"]');
    var accessChips = document.querySelector('[data-chips="access"]');
    var searchInput = document.getElementById('search');
    var resetBtn    = document.getElementById('reset');

    var modal       = document.getElementById('modal');
    var modalCover  = document.getElementById('modalCover');
    var modalMeta   = document.getElementById('modalMeta');
    var modalTitle  = document.getElementById('modalTitle');
    var modalDesc   = document.getElementById('modalDesc');
    var modalActions = document.getElementById('modalActions');
    var modalNote   = document.getElementById('modalNote');

    var lastFocused = null;

    // ---------- Вспомогательные функции ----------
    function capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function plural(n, one, few, many) {
        var mod10 = n % 10;
        var mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return one;
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
        return many;
    }

    function normalize(str) {
        return (str || '').toLowerCase().replace(/ё/g, 'е');
    }

    function getItems() {
        return Array.isArray(window.CATALOG) ? window.CATALOG : [];
    }

    // ---------- Доступные значения для чипсов ----------
    function getAvailableTypes() {
        var seen = [];
        getItems().forEach(function (item) {
            if (state.category !== 'all' && item.category !== state.category) return;
            if (seen.indexOf(item.type) === -1) seen.push(item.type);
        });
        return seen;
    }

    function getAvailableThemes() {
        var seen = [];
        getItems().forEach(function (item) {
            if (state.category !== 'all' && item.category !== state.category) return;
            if (item.theme && seen.indexOf(item.theme) === -1) seen.push(item.theme);
        });

        // Сначала темы из списка порядка, затем остальные по алфавиту
        seen.sort(function (a, b) {
            var ia = THEME_ORDER.indexOf(a);
            var ib = THEME_ORDER.indexOf(b);
            if (ia === -1) ia = 999;
            if (ib === -1) ib = 999;
            if (ia !== ib) return ia - ib;
            return a.localeCompare(b, 'ru');
        });

        return seen;
    }

    // ---------- Фильтрация ----------
    function getFiltered() {
        var q = normalize(state.query.trim());

        return getItems().filter(function (item) {
            if (state.category !== 'all' && item.category !== state.category) return false;
            if (state.type !== 'all' && item.type !== state.type) return false;
            if (state.theme !== 'all' && item.theme !== state.theme) return false;
            if (state.access !== 'all' && item.access !== state.access) return false;

            if (q) {
                var haystack = normalize(
                    item.title + ' ' +
                    (item.description || '') + ' ' +
                    (item.theme || '') + ' ' +
                    (item.series || '') + ' ' +
                    (item.type || '')
                );
                if (haystack.indexOf(q) === -1) return false;
            }
            return true;
        });
    }

    // ---------- Обложка с заглушкой ----------
    function fillCover(container, item) {
        container.innerHTML = '';
        container.classList.remove('is-placeholder');
        container.removeAttribute('data-initial');

        if (item.cover) {
            var img = new Image();
            img.src = item.cover;
            img.alt = item.title || '';
            img.loading = 'lazy';
            img.onerror = function () {
                img.remove();
                showPlaceholder(container, item);
            };
            container.appendChild(img);
        } else {
            showPlaceholder(container, item);
        }
    }

    function showPlaceholder(container, item) {
        container.classList.add('is-placeholder');
        var letter = (item.title || '?').replace(/[«»"'()\s]/g, '').charAt(0) || '•';
        container.setAttribute('data-initial', letter.toUpperCase());
    }

    // ---------- Отрисовка карточки ----------
    function createCard(item, index) {
        var card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', item.title);
        card.style.animationDelay = Math.min(index * 35, 350) + 'ms';

        // Обложка + бейдж
        var cover = document.createElement('div');
        cover.className = 'card__cover';
        fillCover(cover, item);

        var badge = document.createElement('span');
        badge.className = 'card__badge ' + (item.access === 'paid'
            ? 'card__badge--paid'
            : 'card__badge--free');
        badge.textContent = item.access === 'paid' ? '🔒 Подписка' : 'Бесплатно';
        cover.appendChild(badge);

        // Текстовая часть
        var body = document.createElement('div');
        body.className = 'card__body';

        var title = document.createElement('div');
        title.className = 'card__title';
        title.textContent = item.title;

        var meta = document.createElement('div');
        meta.className = 'card__meta';

        var typeSpan = document.createElement('span');
        typeSpan.textContent = capitalize(item.type);
        meta.appendChild(typeSpan);

        if (item.theme) {
            meta.appendChild(makeDot());
            var themeSpan = document.createElement('span');
            themeSpan.textContent = item.theme;
            meta.appendChild(themeSpan);
        }

        var more = document.createElement('span');
        more.className = 'card__more';
        var hasFiles = item.file || (Array.isArray(item.files) && item.files.length);
        more.textContent = hasFiles ? 'Скачать →' : 'Подробнее →';

        body.appendChild(title);
        body.appendChild(meta);
        body.appendChild(more);

        card.appendChild(cover);
        card.appendChild(body);

        card.addEventListener('click', function () {
            openModal(item, card);
        });

        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                openModal(item, card);
            }
        });

        return card;
    }

    function makeDot() {
        var dot = document.createElement('span');
        dot.className = 'card__dot';
        return dot;
    }

    // ---------- Отрисовка сетки ----------
    function renderGrid() {
        var items = getFiltered();

        grid.innerHTML = '';
        items.forEach(function (item, i) {
            grid.appendChild(createCard(item, i));
        });

        empty.hidden = items.length !== 0;

        if (items.length > 0) {
            resultCount.textContent = 'Найдено ' + items.length + ' ' +
                plural(items.length, 'материал', 'материала', 'материалов');
        } else {
            resultCount.textContent = '';
        }

        updateResetVisibility();
    }

    // ---------- Чипсы типов ----------
    function renderTypeChips() {
        var types = getAvailableTypes();

        if (state.type !== 'all' && types.indexOf(state.type) === -1) {
            state.type = 'all';
        }

        typeChips.innerHTML = '';

        typeChips.appendChild(makeChip(
            'Все типы',
            state.type === 'all',
            function () {
                state.type = 'all';
                renderAll();
            }
        ));

        types.forEach(function (type) {
            typeChips.appendChild(makeChip(
                capitalize(type),
                state.type === type,
                function () {
                    state.type = (state.type === type) ? 'all' : type;
                    renderAll();
                }
            ));
        });
    }

    // ---------- Чипсы тем ----------
    function renderThemeChips() {
        var themes = getAvailableThemes();

        if (state.theme !== 'all' && themes.indexOf(state.theme) === -1) {
            state.theme = 'all';
        }

        themeChips.innerHTML = '';

        themeChips.appendChild(makeChip(
            'Все темы',
            state.theme === 'all',
            function () {
                state.theme = 'all';
                renderAll();
            }
        ));

        themes.forEach(function (theme) {
            themeChips.appendChild(makeChip(
                theme,
                state.theme === theme,
                function () {
                    state.theme = (state.theme === theme) ? 'all' : theme;
                    renderAll();
                }
            ));
        });
    }

    function makeChip(label, isActive, onClick) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip' + (isActive ? ' is-active' : '');
        chip.textContent = label;
        chip.addEventListener('click', onClick);
        return chip;
    }

    // ---------- Чипсы доступа ----------
    function renderAccessChips() {
        accessChips.querySelectorAll('[data-access]').forEach(function (chip) {
            chip.classList.toggle('is-active', chip.dataset.access === state.access);
        });
    }

    // ---------- Категории ----------
    function renderCategories() {
        var items = getItems();

        document.querySelectorAll('.cat-card').forEach(function (card) {
            var cat = card.dataset.cat;
            var count = items.filter(function (i) { return i.category === cat; }).length;
            var counter = card.querySelector('[data-count]');
            if (counter) {
                counter.textContent = count + ' ' +
                    plural(count, 'материал', 'материала', 'материалов');
            }
            card.classList.toggle('is-active', state.category === cat);
        });
    }

    // ---------- Кнопка сброса ----------
    function updateResetVisibility() {
        var active = state.category !== 'all' ||
                     state.type !== 'all' ||
                     state.theme !== 'all' ||
                     state.access !== 'all' ||
                     state.query.trim() !== '';
        resetBtn.hidden = !active;
    }

    // ---------- Полная перерисовка ----------
    function renderAll() {
        renderCategories();
        renderTypeChips();
        renderThemeChips();
        renderAccessChips();
        renderGrid();
    }

    // ============ МОДАЛЬНОЕ ОКНО ============

    function openModal(item, trigger) {
        lastFocused = trigger || document.activeElement;

        fillCover(modalCover, item);
        modalTitle.textContent = item.title || '';
        modalDesc.textContent = item.description || '';

        // Мета-строка
        modalMeta.innerHTML = '';

        modalMeta.appendChild(makeTag(CATEGORY_LABELS[item.category] || ''));
        modalMeta.appendChild(makeTag(capitalize(item.type)));

        if (item.theme) {
            modalMeta.appendChild(makeTag(item.theme));
        }

        if (item.series) {
            modalMeta.appendChild(makeTag('Серия: ' + item.series));
        }

        var isPaid = item.access === 'paid';
        modalMeta.appendChild(makeTag(
            isPaid ? '🔒 По подписке' : 'Бесплатно',
            isPaid ? 'tag--paid' : 'tag--free'
        ));

        // Кнопки действий
        buildActions(item, isPaid);

        modalNote.hidden = !isPaid;

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        var closeBtn = modal.querySelector('.modal__close');
        if (closeBtn) closeBtn.focus();
    }

    // ---------- Кнопки в модальном окне ----------
    function buildActions(item, isPaid) {
        modalActions.innerHTML = '';

        // Платный материал — одна кнопка «Получить доступ»
        if (isPaid) {
            modalActions.appendChild(makeButton({
                label: 'Получить доступ',
                href: item.url || '#' ,
                kind: 'primary'
            }));
            return;
        }

        // Набор из нескольких файлов
        if (Array.isArray(item.files) && item.files.length > 0) {
            item.files.forEach(function (f) {
                modalActions.appendChild(makeButton({
                    label: f.label || 'Скачать',
                    href: f.path,
                    kind: 'file',
                    download: true
                }));
            });
            return;
        }

        // Один файл на скачивание
        if (item.file) {
            modalActions.appendChild(makeButton({
                label: 'Скачать',
                href: item.file,
                kind: 'primary',
                download: true
            }));
            return;
        }

        // Веб-проект
        modalActions.appendChild(makeButton({
            label: 'Открыть',
            href: item.url || '#',
            kind: 'primary'
        }));
    }

    function makeButton(opts) {
        var a = document.createElement('a');
        a.className = 'btn ' +
            (opts.kind === 'file' ? 'btn--file' : 'btn--primary') +
            ' btn--wide';
        a.href = opts.href;
        a.textContent = opts.label;

        if (opts.download) a.setAttribute('download', '');
        if (/^https?:/i.test(opts.href)) {
            a.target = '_blank';
            a.rel = 'noopener';
        }

        return a;
    }

    function makeTag(text, modifier) {
        var tag = document.createElement('span');
        tag.className = 'tag' + (modifier ? ' ' + modifier : '');
        tag.textContent = text;
        return tag;
    }

    function closeModal() {
        if (modal.hidden) return;

        modal.hidden = true;
        document.body.style.overflow = '';

        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
        lastFocused = null;
    }

    // ============ СОБЫТИЯ ============

    document.querySelectorAll('.cat-card').forEach(function (card) {
        card.addEventListener('click', function () {
            var cat = card.dataset.cat;
            state.category = (state.category === cat) ? 'all' : cat;
            state.type = 'all';
            state.theme = 'all';
            renderAll();
        });
    });

    accessChips.querySelectorAll('[data-access]').forEach(function (chip) {
        chip.addEventListener('click', function () {
            state.access = chip.dataset.access;
            renderAll();
        });
    });

    searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        renderGrid();
    });

    resetBtn.addEventListener('click', function () {
        state.category = 'all';
        state.type = 'all';
        state.theme = 'all';
        state.access = 'all';
        state.query = '';
        searchInput.value = '';
        renderAll();
    });

    // Кнопка «Подписка» в шапке — пока заглушка
    document.querySelectorAll('[data-subscribe]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Раздел подписки появится позже.\nПока все материалы на сайте бесплатны.');
        });
    });

    // Закрытие модального окна
    modal.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });

    // ============ СТАРТ ============
    renderAll();

})();
