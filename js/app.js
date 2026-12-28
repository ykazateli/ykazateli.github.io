/* ============================================================
   «Указатели» — логика галереи
   Данные берутся из js/catalog.js (window.CATALOG)

   Фильтры:
   • Категория: Интерактивы / Игры / Аппликации
   • Раздел (зависит от категории):
       Интерактивы → Ветхий Завет / Новый Завет
       Игры        → Раскраска / Игра / Пазл
       Аппликации  → разделов нет
   • Доступ: Бесплатно / По подписке
   • Поиск по названию
   ============================================================ */

(function () {
    'use strict';

    var CATEGORY_LABELS = {
        interactive: 'Интерактивы',
        games: 'Игры',
        applique: 'Аппликации'
    };

    // Разделы внутри категорий
    var SECTIONS = {
        // У интерактивов разделов нет — тема (Ветхий/Новый Завет) остаётся
        // только в данных и в поиске.
        games: ['раскраска', 'игра', 'пазл']
    };

    // ---------- Код доступа к платным материалам ----------
    // Может быть несколько кодов: старые продолжают работать,
    // пока покупатели не получат новые.
    var ACCESS_CODES = ['ДОСТУП-2026'];
    var ACCESS_KEY = 'ykz_access';

    // ---------- Яндекс.Метрика ----------
    var COUNTER_ID = 114948880;

    function goal(name) {
        try {
            if (window.ym) window.ym(COUNTER_ID, 'reachGoal', name);
        } catch (e) {}
    }

    var state = {
        category: 'all',
        section: 'all',
        access: 'all',
        query: ''
    };

    // ---------- Элементы ----------
    var grid        = document.getElementById('grid');
    var empty       = document.getElementById('empty');
    var resultCount = document.getElementById('resultCount');
    var sectionChips = document.querySelector('[data-chips="section"]');
    var accessChips  = document.querySelector('[data-chips="access"]');
    var searchInput  = document.getElementById('search');
    var resetBtn     = document.getElementById('reset');

    var modal        = document.getElementById('modal');
    var modalCover   = document.getElementById('modalCover');
    var modalMeta    = document.getElementById('modalMeta');
    var modalTitle   = document.getElementById('modalTitle');
    var modalDesc    = document.getElementById('modalDesc');
    var modalActions = document.getElementById('modalActions');
    var modalNote    = document.getElementById('modalNote');

    var lastFocused = null;

    // ---------- Утилиты ----------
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

    // «Новинка» — пока не прошла дата newUntil (или если она не задана)
    function isNewItem(item) {
        if (!item.isNew) return false;
        if (!item.newUntil) return true;
        var till = new Date(item.newUntil + 'T23:59:59');
        if (isNaN(till.getTime())) return true;
        return new Date() <= till;
    }

    // ---------- Доступ ----------
    function hasAccess() {
        try {
            return localStorage.getItem(ACCESS_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    function grantAccess() {
        try {
            localStorage.setItem(ACCESS_KEY, '1');
        } catch (e) {}
    }

    function revokeAccess() {
        try {
            localStorage.removeItem(ACCESS_KEY);
        } catch (e) {}
    }

    // Сравнение кода: без учёта регистра, пробелов, дефисов и ё/е
    function checkCode(value) {
        function clean(s) {
            return normalize(String(s || ''))
                .replace(/[^a-zа-я0-9]/g, '')
                .toUpperCase();
        }
        var typed = clean(value);
        if (!typed) return false;

        for (var i = 0; i < ACCESS_CODES.length; i++) {
            if (clean(ACCESS_CODES[i]) === typed) return true;
        }
        return false;
    }

    function getItems() {
        return Array.isArray(window.CATALOG) ? window.CATALOG : [];
    }

    // Подпись раздела для карточки и окна
    function sectionLabel(item) {
        if (item.category === 'interactive') return capitalize(item.type);
        if (item.category === 'games') return capitalize(item.type);
        return '';
    }

    function getSections() {
        return SECTIONS[state.category] || [];
    }

    // ---------- Фильтрация ----------
    function getFiltered() {
        var q = normalize(state.query.trim());
        var sections = getSections();

        return getItems().filter(function (item) {
            if (state.category !== 'all' && item.category !== state.category) return false;

            if (state.section !== 'all' && sections.length) {
                if (item.type !== state.section) return false;
            }

            if (state.access !== 'all' && item.access !== state.access) return false;

            if (q) {
                var haystack = normalize(
                    (item.title || '') + ' ' +
                    (item.description || '') + ' ' +
                    (item.theme || '') + ' ' +
                    ((item.themes || []).join(' ')) + ' ' +
                    (item.series || '') + ' ' +
                    (item.type || '')
                );
                if (haystack.indexOf(q) === -1) return false;
            }

            return true;
        });
    }

    // ---------- Обложка ----------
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

    // ---------- Карточка ----------
    function createCard(item, index) {
        var card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', item.title);
        card.style.animationDelay = Math.min(index * 30, 300) + 'ms';

        var cover = document.createElement('div');
        cover.className = 'card__cover';
        fillCover(cover, item);

        var badge = document.createElement('span');
        var unlocked = item.access === 'paid' && hasAccess();
        badge.className = 'card__badge ' + (item.access === 'paid'
            ? (unlocked ? 'card__badge--own' : 'card__badge--paid')
            : 'card__badge--free');
        badge.textContent = item.access === 'paid'
            ? (unlocked ? '✓ Доступ открыт' : '🔒 Платный')
            : 'Бесплатно';
        cover.appendChild(badge);

        if (isNewItem(item)) {
            var newBadge = document.createElement('span');
            newBadge.className = 'card__new';
            newBadge.textContent = 'Новинка';
            cover.appendChild(newBadge);
        }

        var body = document.createElement('div');
        body.className = 'card__body';

        var title = document.createElement('div');
        title.className = 'card__title';
        title.textContent = item.title;

        body.appendChild(title);

        var label = item.video ? '▶ Видео-инструкция' : sectionLabel(item);
        if (label) {
            var meta = document.createElement('div');
            meta.className = 'card__meta';
            meta.textContent = label;
            body.appendChild(meta);
        }

        var more = document.createElement('span');
        more.className = 'card__more';
        var hasFiles = item.file || (Array.isArray(item.files) && item.files.length);
        if (item.access === 'paid' && !hasAccess()) {
            more.textContent = 'Получить доступ →';
        } else {
            more.textContent = hasFiles ? 'Скачать →' : 'Подробнее →';
        }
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

    // ---------- Порядок карточек при «Все» ----------
    // Сначала идут несколько бесплатных материалов, затем платные и
    // бесплатные чередуются до конца списка.
    var FREE_HEAD = 8;

    function mixForAll(items) {
        var head = [];
        var rest = [];
        var freeTaken = 0;
        for (var i = 0; i < items.length; i++) {
            if (items[i].access !== 'paid' && freeTaken < FREE_HEAD) {
                head.push(items[i]);
                freeTaken++;
            } else {
                rest.push(items[i]);
            }
        }
        var paid = [];
        var free = [];
        for (var j = 0; j < rest.length; j++) {
            (rest[j].access === 'paid' ? paid : free).push(rest[j]);
        }
        var out = head.slice();
        var p = 0, f = 0;
        while (p < paid.length || f < free.length) {
            if (p < paid.length) out.push(paid[p++]);
            if (f < free.length) out.push(free[f++]);
        }
        return out;
    }

    // ---------- Сетка ----------
    function renderGrid() {
        var items = getFiltered();

        if (state.access === 'all' && !state.query.trim()) {
            items = mixForAll(items);
        }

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
        updateAccessLink();
    }

    // ---------- Разделы ----------
    function renderSections() {
        var sections = getSections();

        if (!sections.length) {
            state.section = 'all';
            sectionChips.hidden = true;
            sectionChips.innerHTML = '';
            return;
        }

        sectionChips.hidden = false;

        if (state.section !== 'all' && sections.indexOf(state.section) === -1) {
            state.section = 'all';
        }

        sectionChips.innerHTML = '';

        sectionChips.appendChild(makeChip(
            'Все',
            state.section === 'all',
            function () {
                state.section = 'all';
                renderAll();
            }
        ));

        sections.forEach(function (section) {
            var label = (state.category === 'games') ? capitalize(section) : section;
            sectionChips.appendChild(makeChip(
                label,
                state.section === section,
                function () {
                    state.section = (state.section === section) ? 'all' : section;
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

    // ---------- Доступ ----------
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

    // ---------- Сброс ----------
    function updateResetVisibility() {
        var active = state.category !== 'all' ||
                     state.section !== 'all' ||
                     state.access !== 'all' ||
                     state.query.trim() !== '';
        resetBtn.hidden = !active;
    }

    function renderAll() {
        renderCategories();
        renderSections();
        renderAccessChips();
        renderGrid();
    }

    // ============ МОДАЛЬНОЕ ОКНО ============

    function openModal(item, trigger) {
        lastFocused = trigger || document.activeElement;

        modalCover.classList.remove('is-video');
        // Видео — витрина материала: показываем всем, в том числе у платных.
        // Скачивание файлов при этом остаётся только для покупателей.
        var canSeeVideo = !!item.video;
        if (canSeeVideo) {
            modalCover.innerHTML = '';
            modalCover.classList.remove('is-placeholder');
            modalCover.removeAttribute('data-initial');
            modalCover.classList.add('is-video');
            var vid = document.createElement('video');
            vid.src = item.video;
            vid.muted = true;
            vid.defaultMuted = true;
            vid.loop = true;
            vid.autoplay = true;
            vid.setAttribute('muted', '');
            vid.setAttribute('playsinline', '');
            vid.setAttribute('webkit-playsinline', '');
            vid.setAttribute('preload', 'auto');
            vid.className = 'modal__video';
            modalCover.appendChild(vid);

            // Если браузер заблокировал автозапуск — показываем кнопку
            var playAttempt = vid.play();
            if (playAttempt && playAttempt.catch) {
                playAttempt.catch(function () {
                    var playBtn = document.createElement('button');
                    playBtn.type = 'button';
                    playBtn.className = 'video-play';
                    playBtn.setAttribute('aria-label', 'Смотреть видео');
                    playBtn.textContent = '▶';
                    playBtn.addEventListener('click', function () {
                        vid.play();
                        playBtn.remove();
                    });
                    modalCover.appendChild(playBtn);
                });
            }
        } else {
            fillCover(modalCover, item);
        }
        modalTitle.textContent = item.title || '';
        modalDesc.textContent = item.description || '';

        modalMeta.innerHTML = '';

        modalMeta.appendChild(makeTag(CATEGORY_LABELS[item.category] || ''));

        var label = sectionLabel(item);
        if (label) {
            modalMeta.appendChild(makeTag(label));
        }

        var isPaid = item.access === 'paid';
        var unlocked = isPaid && hasAccess();

        modalMeta.appendChild(makeTag(
            isPaid
                ? (unlocked ? '✓ Доступ открыт' : '🔒 Платный')
                : 'Бесплатно',
            isPaid
                ? (unlocked ? 'tag--own' : 'tag--paid')
                : 'tag--free'
        ));

        buildActions(item, isPaid, unlocked);

        if (isPaid && !unlocked) {
            var videoHint = item.video
                ? 'Видео показывает, как это работает. Лист для печати откроется после оплаты.<br>'
                : '';
            modalNote.innerHTML = videoHint +
                'Доступ ко всем платным материалам — 990 ₽, один раз и навсегда.<br>' +
                '<a href="#" class="link-code" data-open-code>Уже есть доступ? Ввести код</a>';
            modalNote.hidden = false;
        } else {
            modalNote.hidden = true;
        }

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        var closeBtn = modal.querySelector('.modal__close');
        if (closeBtn) closeBtn.focus();
    }

    function buildActions(item, isPaid, unlocked) {
        modalActions.innerHTML = '';

        // Платный материал без доступа — ведём на страницу оплаты
        if (isPaid && !unlocked) {
            modalActions.appendChild(makeButton({
                label: 'Получить доступ',
                href: item.buyUrl || 'podpiska/',
                kind: 'primary',
                goal: 'paid_click'
            }));
            return;
        }

        // Что можно скачать: список файлов или один файл
        var files = [];
        if (Array.isArray(item.files) && item.files.length > 0) {
            files = item.files;
        } else if (item.file) {
            files = [{ label: 'Скачать PDF', path: item.file }];
        }

        // 1. Открыть сам материал — интерактив, игру, проект
        if (item.url) {
            modalActions.appendChild(makeButton({
                label: 'Открыть',
                href: item.url,
                kind: 'primary',
                goal: isPaid ? 'open_paid' : 'open_material'
            }));
        }

        // 2. Скачать файлы — бонус или сам материал
        files.forEach(function (f) {
            modalActions.appendChild(makeButton({
                label: f.label || 'Скачать',
                href: f.path,
                kind: 'file',
                download: true,
                goal: 'download'
            }));
        });

        // 3. На случай, если открывать нечего
        if (!item.url && files.length === 0) {
            modalActions.appendChild(makeButton({
                label: 'Открыть',
                href: '#',
                kind: 'primary'
            }));
        }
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
        if (opts.goal) {
            a.addEventListener('click', function () { goal(opts.goal); });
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
            state.section = 'all';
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
        state.section = 'all';
        state.access = 'all';
        state.query = '';
        searchInput.value = '';
        renderAll();
    });

    document.querySelectorAll('[data-subscribe]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Раздел подписки появится позже.\nПока все материалы на сайте бесплатны.');
        });
    });

    modal.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeCodeModal();
            closeModal();
        }
    });

    // ============ КОД ДОСТУПА ============
    var codeModal = document.getElementById('codeModal');
    var codeInput = document.getElementById('codeInput');
    var codeError = document.getElementById('codeError');
    var codeSubmit = document.getElementById('codeSubmit');

    function openCodeModal(e) {
        if (e) e.preventDefault();
        if (!codeModal) return;
        codeModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (codeError) codeError.hidden = true;
        if (codeInput) {
            codeInput.value = '';
            setTimeout(function () { codeInput.focus(); }, 50);
        }
    }

    function closeCodeModal() {
        if (!codeModal || codeModal.hidden) return;
        codeModal.hidden = true;
        document.body.style.overflow = modal.hidden ? '' : 'hidden';
    }

    function submitCode() {
        if (!codeInput) return;
        if (checkCode(codeInput.value)) {
            grantAccess();
            goal('code_ok');
            closeCodeModal();
            closeModal();
            renderAll();
        } else if (codeError) {
            codeError.hidden = false;
            codeInput.select();
        }
    }

    if (codeModal) {
        codeModal.addEventListener('click', function (e) {
            if (e.target.closest('[data-code-close]')) closeCodeModal();
        });
    }
    if (codeSubmit) codeSubmit.addEventListener('click', submitCode);
    if (codeInput) {
        codeInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                submitCode();
            }
        });
    }

    // ---------- Кнопка «Сбросить доступ» ----------
    var resetAccessLink = document.getElementById('resetAccess');

    function updateAccessLink() {
        if (resetAccessLink) resetAccessLink.hidden = !hasAccess();
    }

    if (resetAccessLink) {
        resetAccessLink.addEventListener('click', function (e) {
            e.preventDefault();
            if (confirm('Закрыть доступ на этом устройстве? Код можно будет ввести снова.')) {
                revokeAccess();
                renderAll();
            }
        });
    }

    // Любая кнопка «Уже есть доступ? Ввести код»
    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-open-code]')) openCodeModal(e);
    });

    // ============ СТАРТ ============
    renderAll();

})();
