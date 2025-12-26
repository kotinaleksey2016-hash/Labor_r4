class DataLoader {
    constructor() {
        // Получаем DOM-элементы
        this.dataContainer = document.getElementById('dataContainer');
        this.loadBtn = document.getElementById('loadBtn');
        this.clearBtn = document.getElementById('clearBtn');

        // Привязываем обработчики событий с привязкой контекста
        this.loadBtn.addEventListener('click', this.loadData.bind(this));
        this.clearBtn.addEventListener('click', this.clearData.bind(this));
    }

    /**
     * Показывает индикатор загрузки в контейнере
     */
    showLoading() {
        this.dataContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                Загружаем данные...
            </div>
        `;
    }

    /**
     * Очищает контейнер данных и возвращает placeholder
     */
    clearData() {
        this.dataContainer.innerHTML = '<div class="placeholder">Нажмите «Загрузить данные», чтобы начать</div>';
    }

    /**
     * Отображает сообщение об ошибке в контейнере
     * @param {string} message - Текст ошибки для отображения
     */
    showError(message) {
        this.dataContainer.innerHTML = `<div class="error">${message}</div>`;
    }

    /**
     * Формирует HTML-разметку для отдельного поста
     * @param {Object} post - Объект поста из API
     * @returns {string} Сформированная HTML-строка
     */
    renderPost(post) {
        return `
            <article class="post-item">
                <h3 class="post-title">${this.escapeHtml(post.title || 'Без заголовка')}</h3>
                <div class="post-meta">
                    <span>Автор: пользователь #${this.escapeHtml(post.userId || 'N/A')}</span>
                    <span>| ID поста: ${this.escapeHtml(post.id || 'N/A')}</span>
                </div>
                <div class="post-body">${this.escapeHtml(post.body || 'Нет содержимого')}</div>
            </article>
        `;
    }

    /**
     * Экранирует HTML-символы для безопасного вывода текста
     * @param {string} str - Исходная строка
     * @returns {string} Экранированная строка
     */
    escapeHtml(str) {
        if (typeof str !== 'string') return '';
        
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    /**
     * Асинхронно загружает данные из API и обрабатывает результат
     */
    async loadData() {
        try {
            // Показываем индикатор загрузки
            this.showLoading();

            // Отправляем запрос к API
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

            // Проверяем статус ответа
            if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status} ${response.statusText}`);
            }

            // Преобразуем ответ в JSON
            const posts = await response.json();

            // Формируем HTML для всех постов
            if (posts.length > 0) {
                const html = posts.map(post => this.renderPost(post)).join('');
                this.dataContainer.innerHTML = html;
            } else {
                this.dataContainer.innerHTML = '<div class="placeholder">Данные не найдены</div>';
            }

        } catch (error) {
            console.error('Ошибка при загрузке данных:', error);
            
            // Отображаем пользовательское сообщение об ошибке
            let userMessage = 'Не удалось загрузить данные. Проверьте подключение к интернету.';
            if (error.message.includes('HTTP')) {
                userMessage = `Ошибка сервера: ${error.message}`;
            }
            
            this.showError(userMessage);
        }
    }
}

// Инициализация приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    const dataLoader = new DataLoader();
});
