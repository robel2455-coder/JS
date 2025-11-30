class ButtonComponent {
    constructor(config) {
        this.config = {
            text: 'Button',
            type: 'primary',
            size: 'medium',
            disabled: false,
            loading: false,
            icon: null,
            onClick: null,
            ...config
        };
        
        this.element = null;
        this.init();
    }
    
    init() {
        this.createElement();
        this.applyStyles();
        this.bindEvents();
    }
    
    createElement() {
        this.element = document.createElement('button');
        this.element.className = this.getClassNames();
        this.element.textContent = this.config.text;
        this.element.disabled = this.config.disabled;
        
        // Додаємо іконку якщо є
        if (this.config.icon) {
            this.addIcon();
        }
        
        // Додаємо стан завантаження
        if (this.config.loading) {
            this.setLoading(true);
        }
    }
    
    getClassNames() {
        const classes = ['ui-button', `ui-button--${this.config.type}`];
        
        if (this.config.size !== 'medium') {
            classes.push(`ui-button--${this.config.size}`);
        }
        
        if (this.config.icon) {
            classes.push('ui-button--with-icon');
        }
        
        if (this.config.loading) {
            classes.push('ui-button--loading');
        }
        
        return classes.join(' ');
    }
    
    addIcon() {
        const icon = document.createElement('span');
        icon.className = 'ui-button__icon';
        icon.innerHTML = this.config.icon;
        this.element.prepend(icon);
    }
    
    applyStyles() {
        // Додаткові стилі можна додати тут
        if (this.config.customStyles) {
            Object.assign(this.element.style, this.config.customStyles);
        }
    }
    
    bindEvents() {
        if (this.config.onClick && typeof this.config.onClick === 'function') {
            this.element.addEventListener('click', (e) => {
                if (!this.config.disabled && !this.config.loading) {
                    this.config.onClick(e);
                }
            });
        }
    }
    
    // Публічні методи
    setLoading(loading) {
        this.config.loading = loading;
        
        if (loading) {
            this.element.classList.add('ui-button--loading');
            this.element.disabled = true;
        } else {
            this.element.classList.remove('ui-button--loading');
            this.element.disabled = this.config.disabled;
        }
    }
    
    setDisabled(disabled) {
        this.config.disabled = disabled;
        this.element.disabled = disabled;
    }
    
    setText(text) {
        this.config.text = text;
        this.element.textContent = text;
    }
    
    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
    
    // Метод для отримання DOM елементу
    getElement() {
        return this.element;
    }
}