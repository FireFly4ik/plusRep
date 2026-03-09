// ========== FAQ АККОРДЕОН ==========

// Функция для переключения FAQ аккордеона
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('is-active');

    // Закрываем все открытые вопросы
    document.querySelectorAll('.faq-item.is-active').forEach(item => {
        item.classList.remove('is-active');
    });

    // Открываем текущий, если он был закрыт
    if (!isActive) {
        faqItem.classList.add('is-active');
    }
}

// ========== АВТОДОПОЛНЕНИЕ ДЛЯ ПОИСКА ИГР ==========

// Список игр (командные и экстракшен-шутеры)
const games = [
    // Командные шутеры
    'CS:GO',
    'CS2',
    'Valorant',
    'Rainbow Six Siege',
    'Overwatch',
    'Overwatch 2',
    'Apex Legends',
    'Call of Duty: Warzone',
    'PUBG',

    // Экстракшен-шутеры
    'Escape from Tarkov',
    'Hunt: Showdown',
    'The Cycle: Frontier',
    'Marauders',
    'Dark and Darker',

    // MOBA (командная игра)
    'Dota 2',
    'League of Legends',

    // Другие командные
    'Fortnite',
    'Rocket League'
];

// Функция инициализации автодополнения для конкретного поля
function initAutocomplete(inputId, dropdownId) {
    const input = document.getElementById(inputId);
    const dropdown = document.getElementById(dropdownId);

    if (!input || !dropdown) return;

    let selectedIndex = -1;

    // Фокус на поле ввода - показываем все варианты
    input.addEventListener('focus', function() {
        showDropdown(games, dropdown);
    });

    // Ввод текста - фильтруем варианты
    input.addEventListener('input', function() {
        const value = this.value.toLowerCase().trim();

        if (value === '') {
            showDropdown(games, dropdown);
        } else {
            const filtered = games.filter(game =>
                game.toLowerCase().includes(value)
            );
            showDropdown(filtered, dropdown);
        }
        selectedIndex = -1;
    });

    // Клавиатурная навигация
    input.addEventListener('keydown', function(e) {
        const items = dropdown.querySelectorAll('.autocomplete-dropdown-item');

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
            updateSelection(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSelection(items);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && items[selectedIndex]) {
                selectGame(items[selectedIndex].textContent, input, dropdown);
            }
        } else if (e.key === 'Escape') {
            hideDropdown(dropdown);
        }
    });

    // Клик вне области - скрываем выпадающий список
    document.addEventListener('click', function(e) {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
            hideDropdown(dropdown);
        }
    });

    // Функция показа выпадающего списка
    function showDropdown(items, dropdownEl) {
        if (items.length === 0) {
            dropdownEl.innerHTML = '<div class="autocomplete-dropdown-item no-results">Игра не найдена</div>';
        } else {
            dropdownEl.innerHTML = items.map(game =>
                `<div class="autocomplete-dropdown-item">${game}</div>`
            ).join('');

            // Добавляем обработчики клика для каждого элемента
            dropdownEl.querySelectorAll('.autocomplete-dropdown-item:not(.no-results)').forEach(item => {
                item.addEventListener('click', function() {
                    selectGame(this.textContent, input, dropdownEl);
                });
            });
        }

        dropdownEl.classList.add('is-active');
        selectedIndex = -1;
    }

    // Функция скрытия выпадающего списка
    function hideDropdown(dropdownEl) {
        dropdownEl.classList.remove('is-active');
        selectedIndex = -1;
    }

    // Функция выбора игры
    function selectGame(game, inputEl, dropdownEl) {
        inputEl.value = game;
        hideDropdown(dropdownEl);
        inputEl.blur();
    }

    // Функция обновления выделения при навигации клавиатурой
    function updateSelection(items) {
        items.forEach((item, index) => {
            if (index === selectedIndex) {
                item.classList.add('is-selected');
                item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            } else {
                item.classList.remove('is-selected');
            }
        });
    }
}

// ========== МОДАЛЬНОЕ ОКНО ОТЗЫВА ==========

function initReviewModal() {
    const openBtn     = document.getElementById('openReviewModal');
    const modal       = document.getElementById('reviewModal');
    if (!openBtn || !modal) return;

    const closeBtns   = [
        document.getElementById('closeReviewModal'),
        document.getElementById('cancelReview'),
        document.getElementById('reviewModalBg'),
    ];
    const submitBtn        = document.getElementById('submitReview');
    const typePositiveBtn  = document.getElementById('typePositive');
    const typeNegativeBtn  = document.getElementById('typeNegative');
    const reviewTextArea   = document.getElementById('reviewText');
    const charCounter      = document.getElementById('reviewCharCounter');
    const typeError        = document.getElementById('typeError');
    const textError        = document.getElementById('reviewTextError');

    let selectedType = null; // 'positive' | 'negative' | null

    // Открыть модальное окно
    openBtn.addEventListener('click', function () {
        modal.classList.add('is-active');
        reviewTextArea.focus();
    });

    // Закрыть модальное окно
    closeBtns.forEach(function (btn) {
        if (!btn) return;
        btn.addEventListener('click', closeModal);
    });

    // Закрытие по Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-active')) {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('is-active');
        resetModal();
    }

    function resetModal() {
        selectedType = null;
        typePositiveBtn.classList.remove('is-selected-positive', 'is-selected-negative');
        typeNegativeBtn.classList.remove('is-selected-positive', 'is-selected-negative');
        reviewTextArea.value = '';
        reviewTextArea.classList.remove('is-danger');
        charCounter.textContent = '0 / 250';
        typeError.textContent = '';
        textError.textContent = '';
    }

    // Выбор типа отзыва
    typePositiveBtn.addEventListener('click', function () {
        selectedType = 'positive';
        typePositiveBtn.classList.add('is-selected-positive');
        typePositiveBtn.classList.remove('is-selected-negative');
        typeNegativeBtn.classList.remove('is-selected-positive', 'is-selected-negative');
        typeError.textContent = '';
    });

    typeNegativeBtn.addEventListener('click', function () {
        selectedType = 'negative';
        typeNegativeBtn.classList.add('is-selected-negative');
        typeNegativeBtn.classList.remove('is-selected-positive');
        typePositiveBtn.classList.remove('is-selected-positive', 'is-selected-negative');
        typeError.textContent = '';
    });

    // Счётчик символов
    reviewTextArea.addEventListener('input', function () {
        const len = this.value.length;
        charCounter.textContent = len + ' / 250';
        if (len >= 10 && len <= 250) {
            reviewTextArea.classList.remove('is-danger');
            textError.textContent = '';
        }
    });

    // Отправка / валидация
    submitBtn.addEventListener('click', function () {
        let valid = true;

        // Проверка типа отзыва
        if (!selectedType) {
            typeError.textContent = 'Пожалуйста, выберите тип отзыва';
            valid = false;
        } else {
            typeError.textContent = '';
        }

        // Проверка текста
        const text = reviewTextArea.value.trim();
        if (text.length < 10) {
            textError.textContent = 'Отзыв должен содержать не менее 10 символов';
            reviewTextArea.classList.add('is-danger');
            valid = false;
        } else if (text.length > 250) {
            textError.textContent = 'Отзыв не должен превышать 250 символов';
            reviewTextArea.classList.add('is-danger');
            valid = false;
        } else {
            textError.textContent = '';
            reviewTextArea.classList.remove('is-danger');
        }

        if (!valid) return;

        // Успех — закрываем и выводим уведомление
        closeModal();
        alert('Отзыв успешно отправлен!');
    });
}

// Инициализация автодополнения при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Автодополнение для страницы поиска
    initAutocomplete('gameInput', 'gameDropdown');

    // Автодополнение для страницы добавления игрока
    initAutocomplete('playerGame', 'addPlayerGameDropdown');

    // Модальное окно отзыва
    initReviewModal();

    // ========== ФОРМА ДОБАВЛЕНИЯ ИГРОКА ==========
    const addPlayerForm = document.getElementById('addPlayerForm');

    if (addPlayerForm) {
        addPlayerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const nickname = document.getElementById('playerNickname').value.trim();
            const game = document.getElementById('playerGame').value.trim();

            // Валидация
            if (!nickname || !game) {
                alert('Пожалуйста, заполните обязательные поля (Никнейм и Игра)');
                return;
            }

            // Сохраняем данные в localStorage для демонстрации
            localStorage.setItem('newPlayerNickname', nickname);
            localStorage.setItem('newPlayerGame', game);

            // Перенаправляем на страницу профиля
            window.location.href = 'player.html';
        });
    }
});

