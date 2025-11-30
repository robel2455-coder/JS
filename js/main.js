// Головний файл для ініціалізації всіх компонентів
class App {
    constructor() {
        this.components = {};
        this.init();
    }
    
    init() {
        // Чекаємо поки DOM повністю завантажиться
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }
    
    initializeComponents() {
        this.initNavigation();
        this.initButtons();
        this.initModal();
        this.bindGlobalEvents();
        
        console.log(' Адаптивні UI компоненти ініціалізовані!');
    }
    
    // Ініціалізація навігації
    initNavigation() {
        const navConfig = {
            brand: {
                text: 'UI Components',
                href: '#'
            },
            items: [
                {
                    text: 'Головна',
                    href: '#home',
                    active: true,
                    onClick: (e) => this.handleNavClick(e, 'home')
                },
                {
                    text: 'Кнопки',
                    href: '#buttons', 
                    onClick: (e) => this.handleNavClick(e, 'buttons')
                },
                {
                    text: 'Модальні вікна',
                    href: '#modals',
                    onClick: (e) => this.handleNavClick(e, 'modals')
                },
                {
                    text: 'Документація',
                    href: '#docs',
                    onClick: (e) => this.handleNavClick(e, 'docs')
                },
                {
                    text: 'Про нас',
                    href: '#about',
                    dropdown: [
                        {
                            text: 'Команда',
                            href: '#team',
                            onClick: (e) => this.handleNavClick(e, 'team')
                        },
                        {
                            text: 'Контакти', 
                            href: '#contacts',
                            onClick: (e) => this.handleNavClick(e, 'contacts')
                        }
                    ]
                }
            ],
            sticky: true
        };
        
        this.components.navigation = new NavComponent(navConfig);
        const header = document.querySelector('header');
        if (header) {
            header.prepend(this.components.navigation.getElement());
        }
    }
    
    // Ініціалізація демо-кнопок
    initButtons() {
        const buttonsContainer = document.getElementById('buttons-container');
        if (!buttonsContainer) {
            console.error(' Контейнер для кнопок не знайдено!');
            return;
        }
        
        const buttonConfigs = [
            {
                text: 'Primary кнопка',
                type: 'primary',
                onClick: () => this.showNotification('Primary кнопка натиснута!')
            },
            {
                text: 'Secondary кнопка',
                type: 'secondary', 
                onClick: () => this.showNotification('Secondary кнопка натиснута!')
            },
            {
                text: 'Success кнопка',
                type: 'success',
                onClick: () => this.showNotification('Success кнопка натиснута!')
            },
            {
                text: 'Danger кнопка',
                type: 'danger',
                onClick: () => this.showNotification('Danger кнопка натиснута!')
            },
            {
                text: 'Outline кнопка',
                type: 'outline',
                onClick: () => this.showNotification('Outline кнопка натиснута!')
            },
            {
                text: 'Завантаження...',
                type: 'primary',
                loading: false,
                onClick: (e) => this.handleLoadingButton(e)
            },
            {
                text: 'Small кнопка',
                type: 'primary',
                size: 'small',
                onClick: () => this.showNotification('Small кнопка натиснута!')
            },
            {
                text: 'Large кнопка', 
                type: 'primary',
                size: 'large',
                onClick: () => this.showNotification('Large кнопка натиснута!')
            },
            {
                text: 'Відключена кнопка',
                type: 'primary',
                disabled: true
            }
        ];
        
        // Створюємо кнопки та додаємо їх в контейнер
        this.components.buttons = [];
        buttonConfigs.forEach(config => {
            try {
                const button = new ButtonComponent(config);
                buttonsContainer.appendChild(button.getElement());
                this.components.buttons.push(button);
            } catch (error) {
                console.error(' Помилка створення кнопки:', error);
            }
        });

        // Додаємо кнопки для демонстрації різних типів модальних вікон
        this.addDemoModalButtons();
    }
    
    // Ініціалізація модальних вікон
    initModal() {
        const openModalBtn = document.getElementById('open-modal-btn');
        
        if (!openModalBtn) {
            console.error(' Кнопка відкриття модального вікна не знайдена!');
            return;
        }
        
        // Конфігурація головного модального вікна
        this.components.mainModal = new ModalComponent({
            title: 'Демонстраційне модальне вікно',
            content: this.createModalContent(),
            size: 'medium',
            buttons: [
                {
                    text: 'Зберегти',
                    type: 'primary',
                    onClick: () => {
                        this.showNotification('Дані збережено!');
                        this.components.mainModal.close();
                    }
                },
                {
                    text: 'Скасувати',
                    type: 'secondary', 
                    onClick: () => this.components.mainModal.close()
                }
            ],
            onClose: () => console.log('Модальне вікно закрито')
        });
        
        // Обробник для кнопки відкриття модального вікна
        openModalBtn.addEventListener('click', () => {
            this.components.mainModal.open();
        });
    }
    
    // Додавання демо-кнопок для різних типів модальних вікон
    addDemoModalButtons() {
        const buttonsContainer = document.getElementById('buttons-container');
        if (!buttonsContainer) return;
        
        const modalDemoButtons = [
            {
                text: 'Small Modal',
                type: 'outline',
                onClick: () => this.showDemoModal('small', 'Мале модальне вікно')
            },
            {
                text: 'Large Modal',
                type: 'outline',
                onClick: () => this.showDemoModal('large', 'Велике модальне вікно')
            },
            {
                text: 'Success Modal',
                type: 'success',
                onClick: () => this.showDemoModal('medium', 'Успіх!', 'success')
            }
        ];
        
        modalDemoButtons.forEach(config => {
            try {
                const button = new ButtonComponent(config);
                buttonsContainer.appendChild(button.getElement());
            } catch (error) {
                console.error(' Помилка створення демо-кнопки:', error);
            }
        });
    }
    
    // Створення контенту для модального вікна
    createModalContent() {
        const content = document.createElement('div');
        content.innerHTML = `
            <p>Це демонстраційне модальне вікно, створене за допомогою нашого компонента.</p>
            <p>Воно повністю адаптивне та працює на всіх пристроях.</p>
            
            <div style="margin-top: 20px;">
                <h4>Особливості:</h4>
                <ul>
                    <li>Адаптивний дизайн</li>
                    <li>Закриття по кліку на оверлей</li>
                    <li>Закриття клавішею ESC</li>
                    <li>Плавні анімації</li>
                    <li>Доступність (accessibility)</li>
                </ul>
            </div>
            
            <div style="margin-top: 20px;">
                <label for="demo-input">Демо-поле введення:</label>
                <input type="text" id="demo-input" class="demo-input" placeholder="Введіть текст..." 
                       style="width: 100%; padding: 8px; margin-top: 8px; border: 1px solid #ddd; border-radius: 4px;">
            </div>
        `;
        return content;
    }
    
    // Показати демо-модальне вікно
    showDemoModal(size, title, type = 'default') {
        const modal = new ModalComponent({
            title: title,
            content: `<p>Це демонстрація модального вікна розміру <strong>${size}</strong>.</p>
                     <p>Тип: <strong>${type}</strong></p>`,
            size: size,
            type: type,
            buttons: [
                {
                    text: 'ОК',
                    type: 'primary',
                    onClick: () => modal.close()
                }
            ]
        });
        
        modal.open();
    }
    
    // Обробник для кнопки з завантаженням
    handleLoadingButton(e) {
        const button = e.target.closest('.ui-button');
        if (!button) return;
        
        const buttonComponent = this.components.buttons.find(comp => 
            comp.getElement() === button
        );
        
        if (buttonComponent) {
            buttonComponent.setLoading(true);
            buttonComponent.setText('Завантаження...');
            
            // Симулюємо завантаження
            setTimeout(() => {
                buttonComponent.setLoading(false);
                buttonComponent.setText('Завантаження...');
                this.showNotification('Завантаження завершено!');
            }, 2000);
        }
    }
    
    // Обробник кліку по навігації
    handleNavClick(e, section) {
        e.preventDefault();
        this.showNotification(`Перехід до розділу: ${section}`);
        
        // Оновлюємо активний пункт меню
        if (this.components.navigation && this.components.navigation.config.items) {
            const itemIndex = this.components.navigation.config.items.findIndex(
                item => item.text.toLowerCase().includes(section)
            );
            if (itemIndex !== -1) {
                this.components.navigation.setActiveItem(itemIndex);
            }
        }
    }
    
    // Показати сповіщення
    showNotification(message) {
        try {
            // Створюємо сповіщення
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--success-color);
                color: white;
                padding: 12px 20px;
                border-radius: var(--border-radius);
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10001;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 300px;
                word-wrap: break-word;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Анімація появи
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 10);
            
            // Автоматичне закриття
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        } catch (error) {
            console.error(' Помилка показу сповіщення:', error);
        }
    }
    
    // Глобальні обробники подій
    bindGlobalEvents() {
        // Обробник зміни розміру вікна
        window.addEventListener('resize', () => {
            console.log(' Розмір вікна змінено:', window.innerWidth, 'x', window.innerHeight);
        });
        
        // Демонстрація доступності
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F1') {
                e.preventDefault();
                this.showNotification('Довідка: Використовуйте Tab для навігації, ESC для закриття модальних вікон');
            }
        });
    }
}

// Демонстраційні функції для тестування
const demoFunctions = {
    showSuccessModal: function() {
        const modal = new ModalComponent({
            title: 'Успішна операція!',
            content: '<p>Операція виконана успішно. Всі зміни збережено.</p>',
            type: 'success',
            buttons: [
                {
                    text: 'Готово',
                    type: 'success',
                    onClick: () => modal.close()
                }
            ]
        });
        modal.open();
    },
    
    showErrorModal: function() {
        const modal = new ModalComponent({
            title: 'Помилка!',
            content: '<p>Сталася помилка під час виконання операції. Спробуйте ще раз.</p>',
            type: 'danger',
            buttons: [
                {
                    text: 'Зрозуміло',
                    type: 'danger',
                    onClick: () => modal.close()
                }
            ]
        });
        modal.open();
    },
    
    testAllComponents: function() {
        const modal = new ModalComponent({
            title: 'Тестування компонентів',
            content: `
                <div style="display: grid; gap: 10px; margin-top: 15px;">
                    <button onclick="demoFunctions.showSuccessModal()" class="ui-button ui-button--success">
                        Тест Success Modal
                    </button>
                    <button onclick="demoFunctions.showErrorModal()" class="ui-button ui-button--danger">
                        Тест Error Modal
                    </button>
                    <button onclick="window.app.showNotification('Тест сповіщення!')" class="ui-button ui-button--primary">
                        Тест Сповіщення
                    </button>
                </div>
            `,
            size: 'medium'
        });
        modal.open();
    }
};

// Ініціалізація додатку після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    window.demoFunctions = demoFunctions;
    console.log(' Додаток успішно ініціалізовано!');
});

// Резервна ініціалізація якщо DOM вже завантажений
if (document.readyState !== 'loading') {
    window.app = new App();
    window.demoFunctions = demoFunctions;
}
// Додаємо обробники подій для демо-кнопок після завантаження DOM
document.addEventListener('DOMContentLoaded', function() {
    // Тест всіх компонентів
    const testAllBtn = document.getElementById('test-all-btn');
    if (testAllBtn) {
        testAllBtn.addEventListener('click', () => {
            if (window.demoFunctions) {
                window.demoFunctions.testAllComponents();
            }
        });
    }
    
    // Success Modal
    const successModalBtn = document.getElementById('success-modal-btn');
    if (successModalBtn) {
        successModalBtn.addEventListener('click', () => {
            if (window.demoFunctions) {
                window.demoFunctions.showSuccessModal();
            }
        });
    }
    
    // Error Modal  
    const errorModalBtn = document.getElementById('error-modal-btn');
    if (errorModalBtn) {
        errorModalBtn.addEventListener('click', () => {
            if (window.demoFunctions) {
                window.demoFunctions.showErrorModal();
            }
        });
    }
});