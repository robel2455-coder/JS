class NavComponent {
    constructor(config) {
        this.config = {
            brand: {
                text: 'Brand',
                href: '#'
            },
            items: [],
            sticky: false,
            ...config
        };
        
        this.element = null;
        this.menuElement = null;
        this.toggleElement = null;
        this.isOpen = false;
        this.init();
    }
    
    init() {
        this.createElement();
        this.applyStyles();
        this.bindEvents();
    }
    
    createElement() {
        this.element = document.createElement('nav');
        this.element.className = 'ui-nav';
        
        const container = document.createElement('div');
        container.className = 'ui-nav__container';
        
        // Бренд/логотип
        const brand = document.createElement('a');
        brand.className = 'ui-nav__brand';
        brand.href = this.config.brand.href;
        brand.textContent = this.config.brand.text;
        
        // Меню
        this.menuElement = document.createElement('ul');
        this.menuElement.className = 'ui-nav__menu';
        
        // Додаємо пункти меню
        this.config.items.forEach(item => {
            const menuItem = this.createMenuItem(item);
            this.menuElement.appendChild(menuItem);
        });
        
        // Гамбургер кнопка для мобільних
        this.toggleElement = document.createElement('button');
        this.toggleElement.className = 'ui-nav__toggle';
        this.toggleElement.setAttribute('aria-label', 'Toggle navigation');
        this.toggleElement.innerHTML = `
            <span class="ui-nav__toggle-line"></span>
            <span class="ui-nav__toggle-line"></span>
            <span class="ui-nav__toggle-line"></span>
        `;
        
        container.appendChild(brand);
        container.appendChild(this.menuElement);
        container.appendChild(this.toggleElement);
        this.element.appendChild(container);
    }
    
    createMenuItem(item) {
        const li = document.createElement('li');
        li.className = 'ui-nav__item';
        
        const link = document.createElement('a');
        link.className = 'ui-nav__link';
        link.href = item.href || '#';
        link.textContent = item.text;
        
        if (item.active) {
            link.classList.add('ui-nav__link--active');
        }
        
        if (item.onClick) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                item.onClick(e);
            });
        }
        
        li.appendChild(link);
        
        // Додаємо випадаюче меню якщо є
        if (item.dropdown) {
            this.createDropdown(li, item.dropdown);
        }
        
        return li;
    }
    
    createDropdown(parentItem, dropdownItems) {
        const dropdown = document.createElement('div');
        dropdown.className = 'ui-nav__dropdown';
        
        dropdownItems.forEach(dropdownItem => {
            const dropdownLink = document.createElement('a');
            dropdownLink.className = 'ui-nav__dropdown-item';
            dropdownLink.href = dropdownItem.href || '#';
            dropdownLink.textContent = dropdownItem.text;
            
            if (dropdownItem.onClick) {
                dropdownLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    dropdownItem.onClick(e);
                });
            }
            
            dropdown.appendChild(dropdownLink);
        });
        
        parentItem.appendChild(dropdown);
        
        // Обробка для мобільних пристроїв
        if (this.isMobile()) {
            const link = parentItem.querySelector('.ui-nav__link');
            link.addEventListener('click', (e) => {
                if (this.isMobile()) {
                    e.preventDefault();
                    dropdown.classList.toggle('ui-nav__dropdown--open');
                }
            });
        }
    }
    
    applyStyles() {
        if (this.config.sticky) {
            this.element.style.position = 'sticky';
            this.element.style.top = '0';
            this.element.style.zIndex = '1000';
        }
        
        if (this.config.customStyles) {
            Object.assign(this.element.style, this.config.customStyles);
        }
    }
    
    bindEvents() {
        // Гамбургер меню
        this.toggleElement.addEventListener('click', () => {
            this.toggleMenu();
        });
        
        // Закриття меню при кліку поза ним
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.element.contains(e.target)) {
                this.closeMenu();
            }
        });
        
        // Закриття меню при ресайзі вікна
        window.addEventListener('resize', () => {
            if (window.innerWidth > 767 && this.isOpen) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    openMenu() {
        this.menuElement.classList.add('ui-nav__menu--open');
        this.toggleElement.classList.add('ui-nav__toggle--open');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }
    
    closeMenu() {
        this.menuElement.classList.remove('ui-nav__menu--open');
        this.toggleElement.classList.remove('ui-nav__toggle--open');
        this.isOpen = false;
        document.body.style.overflow = '';
        
        // Закриваємо всі випадаючі меню на мобільних
        if (this.isMobile()) {
            const dropdowns = this.menuElement.querySelectorAll('.ui-nav__dropdown');
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('ui-nav__dropdown--open');
            });
        }
    }
    
    isMobile() {
        return window.innerWidth <= 767;
    }
    
    // Публічні методи
    updateItems(newItems) {
        this.config.items = newItems;
        this.menuElement.innerHTML = '';
        
        newItems.forEach(item => {
            const menuItem = this.createMenuItem(item);
            this.menuElement.appendChild(menuItem);
        });
    }
    
    setActiveItem(index) {
        const links = this.menuElement.querySelectorAll('.ui-nav__link');
        links.forEach(link => link.classList.remove('ui-nav__link--active'));
        
        if (links[index]) {
            links[index].classList.add('ui-nav__link--active');
        }
    }
    
    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
    
    getElement() {
        return this.element;
    }
}