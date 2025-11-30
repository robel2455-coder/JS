class ModalComponent {
    constructor(config) {
        this.config = {
            title: 'Modal Title',
            content: '',
            size: 'medium',
            type: 'default',
            showCloseButton: true,
            closeOnOverlay: true,
            closeOnEscape: true,
            buttons: [],
            onClose: null,
            onOpen: null,
            ...config
        };
        
        this.element = null;
        this.overlay = null;
        this.isOpen = false;
        this.init();
    }
    
    init() {
        this.createElement();
        this.bindEvents();
    }
    
    createElement() {
        // Створюємо оверлей
        this.overlay = document.createElement('div');
        this.overlay.className = 'ui-modal-overlay';
        
        // Створюємо модальне вікно
        this.element = document.createElement('div');
        this.element.className = this.getClassNames();
        
        // Заголовок
        const header = document.createElement('div');
        header.className = 'ui-modal__header';
        
        const title = document.createElement('h2');
        title.className = 'ui-modal__title';
        title.textContent = this.config.title;
        
        header.appendChild(title);
        
        // Кнопка закриття
        if (this.config.showCloseButton) {
            const closeButton = document.createElement('button');
            closeButton.className = 'ui-modal__close';
            closeButton.innerHTML = '&times;';
            closeButton.setAttribute('aria-label', 'Close modal');
            header.appendChild(closeButton);
        }
        
        // Контент
        const content = document.createElement('div');
        content.className = 'ui-modal__content';
        
        if (typeof this.config.content === 'string') {
            content.innerHTML = this.config.content;
        } else if (this.config.content instanceof HTMLElement) {
            content.appendChild(this.config.content);
        }
        
        // Футер з кнопками
        const footer = document.createElement('div');
        footer.className = 'ui-modal__footer';
        
        this.config.buttons.forEach(buttonConfig => {
            const button = new ButtonComponent(buttonConfig);
            footer.appendChild(button.getElement());
        });
        
        // Збираємо модальне вікно
        this.element.appendChild(header);
        this.element.appendChild(content);
        
        if (this.config.buttons.length > 0) {
            this.element.appendChild(footer);
        }
        
        // Додаємо до оверлею
        this.overlay.appendChild(this.element);
    }
    
    getClassNames() {
        const classes = ['ui-modal', `ui-modal--${this.config.size}`];
        
        if (this.config.type !== 'default') {
            classes.push(`ui-modal--${this.config.type}`);
        }
        
        if (this.config.animated !== false) {
            classes.push('ui-modal--animated');
        }
        
        return classes.join(' ');
    }
    
    bindEvents() {
        // Кнопка закриття
        const closeButton = this.element.querySelector('.ui-modal__close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.close();
            });
        }
        
        // Клік на оверлей
        if (this.config.closeOnOverlay) {
            this.overlay.addEventListener('click', (e) => {
                if (e.target === this.overlay) {
                    this.close();
                }
            });
        }
        
        // Клавіша ESC
        if (this.config.closeOnEscape) {
            this.escapeHandler = (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            };
            document.addEventListener('keydown', this.escapeHandler);
        }
    }
    
    // Публічні методи
    open() {
        if (this.isOpen) return;
        
        document.body.appendChild(this.overlay);
        document.body.style.overflow = 'hidden';
        
        // Додаємо клас для анімації
        setTimeout(() => {
            this.overlay.classList.add('ui-modal-overlay--visible');
        }, 10);
        
        this.isOpen = true;
        
        // Фокус на модальному вікні для доступності
        this.element.setAttribute('tabindex', '0');
        this.element.focus();
        
        if (this.config.onOpen) {
            this.config.onOpen();
        }
    }
    
    close() {
        if (!this.isOpen) return;
        
        this.overlay.classList.remove('ui-modal-overlay--visible');
        
        setTimeout(() => {
            if (this.overlay.parentNode) {
                this.overlay.parentNode.removeChild(this.overlay);
            }
            document.body.style.overflow = '';
            this.isOpen = false;
            
            if (this.config.onClose) {
                this.config.onClose();
            }
        }, 300);
    }
    
    setContent(content) {
        const contentElement = this.element.querySelector('.ui-modal__content');
        
        if (typeof content === 'string') {
            contentElement.innerHTML = content;
        } else if (content instanceof HTMLElement) {
            contentElement.innerHTML = '';
            contentElement.appendChild(content);
        }
    }
    
    setTitle(title) {
        const titleElement = this.element.querySelector('.ui-modal__title');
        if (titleElement) {
            titleElement.textContent = title;
        }
    }
    
    updateButtons(buttons) {
        const footer = this.element.querySelector('.ui-modal__footer');
        if (footer) {
            footer.innerHTML = '';
            
            buttons.forEach(buttonConfig => {
                const button = new ButtonComponent(buttonConfig);
                footer.appendChild(button.getElement());
            });
        }
    }
    
    destroy() {
        if (this.escapeHandler) {
            document.removeEventListener('keydown', this.escapeHandler);
        }
        
        this.close();
        
        if (this.overlay && this.overlay.parentNode) {
            this.overlay.parentNode.removeChild(this.overlay);
        }
    }
    
    getElement() {
        return this.overlay;
    }
    
    isVisible() {
        return this.isOpen;
    }
}