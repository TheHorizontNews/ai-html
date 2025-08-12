// ПРОСТОЙ JavaScript для AI Reviews сайта
// Без сложных анимаций и конфликтов

document.addEventListener('DOMContentLoaded', function() {
    // Простое меню для мобильных
    const menuBtn = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function() {
            mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
        });
    }
    
    // Простые фильтры - показать/скрыть без анимаций
    const filterButtons = document.querySelectorAll('.filter-button');
    const reviewCards = document.querySelectorAll('.review-card');
    
    // Показать все карточки по умолчанию
    reviewCards.forEach(function(card) {
        card.style.display = 'block';
    });
    
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Убрать активный класс со всех кнопок
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Добавить активный класс к нажатой кнопке
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Переключиться на вкладку "All Reviews"
            const allTab = document.querySelector('[data-tab="all"]');
            const allContent = document.querySelector('.tabs-content[data-tab="all"]');
            
            if (allTab && allContent) {
                // Убрать активные классы со всех вкладок
                document.querySelectorAll('.tabs-trigger').forEach(function(tab) {
                    tab.classList.remove('active');
                });
                document.querySelectorAll('.tabs-content').forEach(function(content) {
                    content.classList.remove('active');
                });
                
                // Активировать вкладку "All Reviews"
                allTab.classList.add('active');
                allContent.classList.add('active');
            }
            
            // Фильтровать карточки
            reviewCards.forEach(function(card) {
                const tags = (card.getAttribute('data-tags') || '').toLowerCase();
                const price = (card.getAttribute('data-price') || '').toLowerCase();
                
                let show = false;
                
                if (filter === 'all') {
                    show = true;
                } else if (filter === 'nsfw') {
                    show = tags.includes('nsfw');
                } else if (filter === 'free') {
                    show = price.includes('free') || tags.includes('free');
                } else if (filter === 'premium') {
                    show = price.includes('$') || tags.includes('premium');
                }
                
                // Простое показать/скрыть
                card.style.display = show ? 'block' : 'none';
            });
        });
    });
    
    // Простые вкладки
    const tabButtons = document.querySelectorAll('.tabs-trigger');
    const tabContents = document.querySelectorAll('.tabs-content');
    
    tabButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-tab');
            
            // Убрать активные классы
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Добавить активные классы
            this.classList.add('active');
            const targetContent = document.querySelector('.tabs-content[data-tab="' + target + '"]');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    console.log('Простой сайт загружен успешно!');
});