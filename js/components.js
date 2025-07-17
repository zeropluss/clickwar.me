/**
 * 组件JavaScript文件
 * 包含可复用的UI组件
 */

// 组件命名空间
const Components = {
    // 模态框组件
    Modal: {
        open: function(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'flex';
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
                
                // 焦点管理
                const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                if (firstFocusable) {
                    firstFocusable.focus();
                }
                
                // ESC键关闭
                modal.addEventListener('keydown', Components.Modal.handleKeydown);
            }
        },

        close: function(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'none';
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                
                // 移除事件监听
                modal.removeEventListener('keydown', Components.Modal.handleKeydown);
            }
        },

        handleKeydown: function(e) {
            if (e.key === 'Escape') {
                const modal = e.currentTarget;
                Components.Modal.close(modal.id);
            }
        },

        init: function() {
            // 初始化所有模态框
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                // 点击背景关闭
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) {
                        Components.Modal.close(modal.id);
                    }
                });

                // 关闭按钮
                const closeButtons = modal.querySelectorAll('.modal-close');
                closeButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        Components.Modal.close(modal.id);
                    });
                });
            });

            // 打开模态框的触发器
            const triggers = document.querySelectorAll('[data-modal-target]');
            triggers.forEach(trigger => {
                trigger.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('data-modal-target');
                    Components.Modal.open(targetId);
                });
            });
        }
    },

    // 标签页组件
    Tabs: {
        init: function() {
            const tabContainers = document.querySelectorAll('.tabs');
            
            tabContainers.forEach(container => {
                const tabs = container.querySelectorAll('.tab-button');
                const panels = container.querySelectorAll('.tab-panel');
                
                tabs.forEach((tab, index) => {
                    tab.addEventListener('click', function() {
                        // 移除所有活动状态
                        tabs.forEach(t => {
                            t.classList.remove('active');
                            t.setAttribute('aria-selected', 'false');
                        });
                        panels.forEach(p => {
                            p.classList.remove('active');
                            p.setAttribute('aria-hidden', 'true');
                        });
                        
                        // 激活当前标签
                        tab.classList.add('active');
                        tab.setAttribute('aria-selected', 'true');
                        panels[index].classList.add('active');
                        panels[index].setAttribute('aria-hidden', 'false');
                    });
                    
                    // 键盘导航
                    tab.addEventListener('keydown', function(e) {
                        let newIndex = index;
                        
                        if (e.key === 'ArrowLeft') {
                            newIndex = index > 0 ? index - 1 : tabs.length - 1;
                        } else if (e.key === 'ArrowRight') {
                            newIndex = index < tabs.length - 1 ? index + 1 : 0;
                        }
                        
                        if (newIndex !== index) {
                            tabs[newIndex].focus();
                            tabs[newIndex].click();
                        }
                    });
                });
            });
        }
    },

    // 手风琴组件
    Accordion: {
        init: function() {
            const accordions = document.querySelectorAll('.accordion');
            
            accordions.forEach(accordion => {
                const items = accordion.querySelectorAll('.accordion-item');
                
                items.forEach(item => {
                    const header = item.querySelector('.accordion-header');
                    const content = item.querySelector('.accordion-content');
                    
                    header.addEventListener('click', function() {
                        const isActive = item.classList.contains('active');
                        
                        // 关闭其他项目（如果需要）
                        if (!accordion.classList.contains('allow-multiple')) {
                            items.forEach(otherItem => {
                                if (otherItem !== item) {
                                    otherItem.classList.remove('active');
                                    const otherContent = otherItem.querySelector('.accordion-content');
                                    otherContent.style.maxHeight = null;
                                    otherItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                                }
                            });
                        }
                        
                        // 切换当前项目
                        if (isActive) {
                            item.classList.remove('active');
                            content.style.maxHeight = null;
                            header.setAttribute('aria-expanded', 'false');
                        } else {
                            item.classList.add('active');
                            content.style.maxHeight = content.scrollHeight + 'px';
                            header.setAttribute('aria-expanded', 'true');
                        }
                    });
                });
            });
        }
    },

    // 工具提示组件
    Tooltip: {
        init: function() {
            const tooltipTriggers = document.querySelectorAll('[data-tooltip]');
            
            tooltipTriggers.forEach(trigger => {
                let tooltip = null;
                
                trigger.addEventListener('mouseenter', function() {
                    const text = this.getAttribute('data-tooltip');
                    const position = this.getAttribute('data-tooltip-position') || 'top';
                    
                    tooltip = Components.Tooltip.create(text, position);
                    document.body.appendChild(tooltip);
                    
                    Components.Tooltip.position(tooltip, trigger, position);
                });
                
                trigger.addEventListener('mouseleave', function() {
                    if (tooltip) {
                        tooltip.remove();
                        tooltip = null;
                    }
                });
                
                // 键盘支持
                trigger.addEventListener('focus', function() {
                    trigger.dispatchEvent(new Event('mouseenter'));
                });
                
                trigger.addEventListener('blur', function() {
                    trigger.dispatchEvent(new Event('mouseleave'));
                });
            });
        },

        create: function(text, position) {
            const tooltip = document.createElement('div');
            tooltip.className = `tooltip tooltip-${position}`;
            tooltip.textContent = text;
            
            Object.assign(tooltip.style, {
                position: 'absolute',
                backgroundColor: 'var(--gray-900)',
                color: 'white',
                padding: 'var(--spacing-2) var(--spacing-3)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-sm)',
                zIndex: '1000',
                whiteSpace: 'nowrap',
                opacity: '0',
                transition: 'opacity var(--transition-fast)'
            });
            
            // 添加箭头
            const arrow = document.createElement('div');
            arrow.className = 'tooltip-arrow';
            Object.assign(arrow.style, {
                position: 'absolute',
                width: '0',
                height: '0',
                borderStyle: 'solid'
            });
            
            tooltip.appendChild(arrow);
            
            // 延迟显示
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
            
            return tooltip;
        },

        position: function(tooltip, trigger, position) {
            const triggerRect = trigger.getBoundingClientRect();
            const tooltipRect = tooltip.getBoundingClientRect();
            const arrow = tooltip.querySelector('.tooltip-arrow');
            
            let top, left;
            
            switch (position) {
                case 'top':
                    top = triggerRect.top - tooltipRect.height - 8;
                    left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
                    arrow.style.top = '100%';
                    arrow.style.left = '50%';
                    arrow.style.marginLeft = '-5px';
                    arrow.style.borderWidth = '5px 5px 0 5px';
                    arrow.style.borderColor = 'var(--gray-900) transparent transparent transparent';
                    break;
                case 'bottom':
                    top = triggerRect.bottom + 8;
                    left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
                    arrow.style.bottom = '100%';
                    arrow.style.left = '50%';
                    arrow.style.marginLeft = '-5px';
                    arrow.style.borderWidth = '0 5px 5px 5px';
                    arrow.style.borderColor = 'transparent transparent var(--gray-900) transparent';
                    break;
                case 'left':
                    top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
                    left = triggerRect.left - tooltipRect.width - 8;
                    arrow.style.top = '50%';
                    arrow.style.left = '100%';
                    arrow.style.marginTop = '-5px';
                    arrow.style.borderWidth = '5px 0 5px 5px';
                    arrow.style.borderColor = 'transparent transparent transparent var(--gray-900)';
                    break;
                case 'right':
                    top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
                    left = triggerRect.right + 8;
                    arrow.style.top = '50%';
                    arrow.style.right = '100%';
                    arrow.style.marginTop = '-5px';
                    arrow.style.borderWidth = '5px 5px 5px 0';
                    arrow.style.borderColor = 'transparent var(--gray-900) transparent transparent';
                    break;
            }
            
            tooltip.style.top = top + window.pageYOffset + 'px';
            tooltip.style.left = left + window.pageXOffset + 'px';
        }
    },

    // 下拉菜单组件
    Dropdown: {
        init: function() {
            const dropdowns = document.querySelectorAll('.dropdown');
            
            dropdowns.forEach(dropdown => {
                const trigger = dropdown.querySelector('.dropdown-trigger');
                const menu = dropdown.querySelector('.dropdown-menu');
                
                trigger.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // 关闭其他下拉菜单
                    Components.Dropdown.closeAll();
                    
                    // 切换当前下拉菜单
                    const isOpen = dropdown.classList.contains('active');
                    if (isOpen) {
                        Components.Dropdown.close(dropdown);
                    } else {
                        Components.Dropdown.open(dropdown);
                    }
                });
                
                // 键盘导航
                trigger.addEventListener('keydown', function(e) {
                    if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        Components.Dropdown.open(dropdown);
                        const firstItem = menu.querySelector('a, button');
                        if (firstItem) firstItem.focus();
                    }
                });
                
                // 菜单项键盘导航
                const menuItems = menu.querySelectorAll('a, button');
                menuItems.forEach((item, index) => {
                    item.addEventListener('keydown', function(e) {
                        if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            const nextItem = menuItems[index + 1] || menuItems[0];
                            nextItem.focus();
                        } else if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            const prevItem = menuItems[index - 1] || menuItems[menuItems.length - 1];
                            prevItem.focus();
                        } else if (e.key === 'Escape') {
                            Components.Dropdown.close(dropdown);
                            trigger.focus();
                        }
                    });
                });
            });
            
            // 点击外部关闭
            document.addEventListener('click', function() {
                Components.Dropdown.closeAll();
            });
        },

        open: function(dropdown) {
            dropdown.classList.add('active');
            const trigger = dropdown.querySelector('.dropdown-trigger');
            trigger.setAttribute('aria-expanded', 'true');
        },

        close: function(dropdown) {
            dropdown.classList.remove('active');
            const trigger = dropdown.querySelector('.dropdown-trigger');
            trigger.setAttribute('aria-expanded', 'false');
        },

        closeAll: function() {
            const activeDropdowns = document.querySelectorAll('.dropdown.active');
            activeDropdowns.forEach(dropdown => {
                Components.Dropdown.close(dropdown);
            });
        }
    },

    // 轮播图组件
    Carousel: {
        init: function() {
            const carousels = document.querySelectorAll('.carousel');
            
            carousels.forEach(carousel => {
                const slides = carousel.querySelectorAll('.carousel-slide');
                const prevBtn = carousel.querySelector('.carousel-prev');
                const nextBtn = carousel.querySelector('.carousel-next');
                const indicators = carousel.querySelectorAll('.carousel-indicator');
                
                let currentSlide = 0;
                let autoplayInterval = null;
                
                // 显示指定幻灯片
                function showSlide(index) {
                    slides.forEach((slide, i) => {
                        slide.classList.toggle('active', i === index);
                    });
                    
                    indicators.forEach((indicator, i) => {
                        indicator.classList.toggle('active', i === index);
                    });
                    
                    currentSlide = index;
                }
                
                // 下一张
                function nextSlide() {
                    const next = (currentSlide + 1) % slides.length;
                    showSlide(next);
                }
                
                // 上一张
                function prevSlide() {
                    const prev = (currentSlide - 1 + slides.length) % slides.length;
                    showSlide(prev);
                }
                
                // 事件监听
                if (nextBtn) {
                    nextBtn.addEventListener('click', nextSlide);
                }
                
                if (prevBtn) {
                    prevBtn.addEventListener('click', prevSlide);
                }
                
                indicators.forEach((indicator, index) => {
                    indicator.addEventListener('click', () => showSlide(index));
                });
                
                // 自动播放
                const autoplay = carousel.getAttribute('data-autoplay');
                if (autoplay) {
                    const interval = parseInt(autoplay) || 5000;
                    
                    function startAutoplay() {
                        autoplayInterval = setInterval(nextSlide, interval);
                    }
                    
                    function stopAutoplay() {
                        if (autoplayInterval) {
                            clearInterval(autoplayInterval);
                            autoplayInterval = null;
                        }
                    }
                    
                    startAutoplay();
                    
                    // 鼠标悬停时暂停
                    carousel.addEventListener('mouseenter', stopAutoplay);
                    carousel.addEventListener('mouseleave', startAutoplay);
                }
                
                // 键盘导航
                carousel.addEventListener('keydown', function(e) {
                    if (e.key === 'ArrowLeft') {
                        prevSlide();
                    } else if (e.key === 'ArrowRight') {
                        nextSlide();
                    }
                });
                
                // 触摸支持
                let touchStartX = 0;
                let touchEndX = 0;
                
                carousel.addEventListener('touchstart', function(e) {
                    touchStartX = e.changedTouches[0].screenX;
                });
                
                carousel.addEventListener('touchend', function(e) {
                    touchEndX = e.changedTouches[0].screenX;
                    
                    const diff = touchStartX - touchEndX;
                    if (Math.abs(diff) > 50) {
                        if (diff > 0) {
                            nextSlide();
                        } else {
                            prevSlide();
                        }
                    }
                });
                
                // 初始化第一张幻灯片
                showSlide(0);
            });
        }
    },

    // 初始化所有组件
    init: function() {
        this.Modal.init();
        this.Tabs.init();
        this.Accordion.init();
        this.Tooltip.init();
        this.Dropdown.init();
        this.Carousel.init();
        
        console.log('所有组件已初始化');
    }
};

// DOM加载完成后初始化组件
document.addEventListener('DOMContentLoaded', function() {
    Components.init();
});

// 导出组件对象
window.Components = Components; 