/**
 * HTML网站模板 - 主JavaScript文件
 * 包含导航、表单处理和通用功能
 */

// 全局变量
const App = {
    init: function() {
        this.initNavigation();
        this.initForms();
        this.initScrollEffects();
        this.initAccessibility();
        this.initPerformance();
        console.log('网站模板已初始化');
    },

    // 导航功能
    initNavigation: function() {
        const navbarToggle = document.getElementById('navbar-toggle');
        const navbarMenu = document.getElementById('navbar-menu');
        
        if (navbarToggle && navbarMenu) {
            navbarToggle.addEventListener('click', function() {
                navbarToggle.classList.toggle('active');
                navbarMenu.classList.toggle('active');
                
                // 更新 aria-expanded 属性
                const isExpanded = navbarMenu.classList.contains('active');
                navbarToggle.setAttribute('aria-expanded', isExpanded);
            });

            // 点击外部关闭菜单
            document.addEventListener('click', function(event) {
                if (!navbarToggle.contains(event.target) && !navbarMenu.contains(event.target)) {
                    navbarToggle.classList.remove('active');
                    navbarMenu.classList.remove('active');
                    navbarToggle.setAttribute('aria-expanded', 'false');
                }
            });

            // ESC键关闭菜单
            document.addEventListener('keydown', function(event) {
                if (event.key === 'Escape') {
                    navbarToggle.classList.remove('active');
                    navbarMenu.classList.remove('active');
                    navbarToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // 平滑滚动到锚点
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        e.preventDefault();
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // 关闭移动端菜单
                        if (navbarToggle && navbarMenu) {
                            navbarToggle.classList.remove('active');
                            navbarMenu.classList.remove('active');
                            navbarToggle.setAttribute('aria-expanded', 'false');
                        }
                    }
                }
            });
        });
    },

    // 表单处理
    initForms: function() {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // 验证表单
                if (App.validateContactForm(data)) {
                    App.submitContactForm(data);
                }
            });
        }

        // 实时验证
        const inputs = document.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                App.validateField(this);
            });
            
            input.addEventListener('input', function() {
                App.clearFieldError(this);
            });
        });
    },

    // 表单验证
    validateContactForm: function(data) {
        let isValid = true;
        const errors = {};

        // 验证姓名
        if (!data.name || data.name.trim().length < 2) {
            errors.name = '姓名至少需要2个字符';
            isValid = false;
        }

        // 验证邮箱
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            errors.email = '请输入有效的邮箱地址';
            isValid = false;
        }

        // 验证主题
        if (!data.subject) {
            errors.subject = '请选择主题';
            isValid = false;
        }

        // 验证消息内容
        if (!data.message || data.message.trim().length < 10) {
            errors.message = '消息内容至少需要10个字符';
            isValid = false;
        }

        // 验证隐私政策
        if (!data.privacy) {
            errors.privacy = '请同意隐私政策';
            isValid = false;
        }

        // 显示错误信息
        if (!isValid) {
            App.showFormErrors(errors);
        }

        return isValid;
    },

    // 验证单个字段
    validateField: function(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let error = '';

        switch (fieldName) {
            case 'name':
                if (value.length < 2) {
                    error = '姓名至少需要2个字符';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    error = '请输入有效的邮箱地址';
                }
                break;
            case 'message':
                if (value.length < 10) {
                    error = '消息内容至少需要10个字符';
                }
                break;
        }

        if (error) {
            App.showFieldError(field, error);
        } else {
            App.clearFieldError(field);
        }
    },

    // 显示字段错误
    showFieldError: function(field, message) {
        App.clearFieldError(field);
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = 'var(--error-color)';
        errorElement.style.fontSize = 'var(--text-sm)';
        errorElement.style.marginTop = 'var(--spacing-1)';
        
        field.parentNode.appendChild(errorElement);
        field.style.borderColor = 'var(--error-color)';
    },

    // 清除字段错误
    clearFieldError: function(field) {
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
        field.style.borderColor = '';
    },

    // 显示表单错误
    showFormErrors: function(errors) {
        Object.keys(errors).forEach(fieldName => {
            const field = document.querySelector(`[name="${fieldName}"]`);
            if (field) {
                App.showFieldError(field, errors[fieldName]);
            }
        });
    },

    // 提交联系表单
    submitContactForm: function(data) {
        const submitButton = document.querySelector('#contact-form button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // 显示加载状态
        submitButton.textContent = '发送中...';
        submitButton.disabled = true;
        
        // 模拟API请求
        setTimeout(() => {
            // 这里应该是实际的API调用
            console.log('表单数据:', data);
            
            // 显示成功消息
            App.showMessage('消息发送成功！我们会尽快回复您。', 'success');
            
            // 重置表单
            document.getElementById('contact-form').reset();
            
            // 恢复按钮状态
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    },

    // 显示消息
    showMessage: function(message, type = 'info') {
        const messageElement = document.createElement('div');
        messageElement.className = `message message-${type}`;
        messageElement.textContent = message;
        
        // 样式设置
        Object.assign(messageElement.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: 'var(--spacing-4) var(--spacing-6)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: '1000',
            maxWidth: '400px',
            fontSize: 'var(--text-base)',
            fontWeight: '500'
        });

        // 根据类型设置颜色
        switch (type) {
            case 'success':
                messageElement.style.backgroundColor = 'var(--success-color)';
                messageElement.style.color = 'white';
                break;
            case 'error':
                messageElement.style.backgroundColor = 'var(--error-color)';
                messageElement.style.color = 'white';
                break;
            case 'warning':
                messageElement.style.backgroundColor = 'var(--warning-color)';
                messageElement.style.color = 'white';
                break;
            default:
                messageElement.style.backgroundColor = 'var(--primary-color)';
                messageElement.style.color = 'white';
        }

        document.body.appendChild(messageElement);

        // 自动移除
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
    },

    // 滚动效果
    initScrollEffects: function() {
        // 滚动到顶部按钮
        const scrollToTop = document.createElement('button');
        scrollToTop.innerHTML = '↑';
        scrollToTop.className = 'scroll-to-top';
        scrollToTop.setAttribute('aria-label', '回到顶部');
        
        Object.assign(scrollToTop.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '20px',
            boxShadow: 'var(--shadow-lg)',
            opacity: '0',
            visibility: 'hidden',
            transition: 'all var(--transition-normal)',
            zIndex: '1000'
        });

        document.body.appendChild(scrollToTop);

        // 滚动监听
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTop.style.opacity = '1';
                scrollToTop.style.visibility = 'visible';
            } else {
                scrollToTop.style.opacity = '0';
                scrollToTop.style.visibility = 'hidden';
            }
        });

        // 点击回到顶部
        scrollToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // 视差滚动效果（可选）
        App.initParallaxEffect();
    },

    // 视差滚动效果
    initParallaxEffect: function() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        if (parallaxElements.length > 0) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                
                parallaxElements.forEach(element => {
                    element.style.transform = `translateY(${rate}px)`;
                });
            });
        }
    },

    // 无障碍功能
    initAccessibility: function() {
        // 跳过导航链接
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = '跳过导航';
        skipLink.className = 'skip-link';
        
        Object.assign(skipLink.style, {
            position: 'absolute',
            top: '-40px',
            left: '6px',
            background: 'var(--primary-color)',
            color: 'white',
            padding: '8px',
            textDecoration: 'none',
            borderRadius: '4px',
            zIndex: '1000'
        });

        skipLink.addEventListener('focus', function() {
            this.style.top = '6px';
        });

        skipLink.addEventListener('blur', function() {
            this.style.top = '-40px';
        });

        document.body.insertBefore(skipLink, document.body.firstChild);

        // 焦点管理
        App.initFocusManagement();
    },

    // 焦点管理
    initFocusManagement: function() {
        // 捕获焦点在模态框内
        const modals = document.querySelectorAll('.modal');
        
        modals.forEach(modal => {
            modal.addEventListener('keydown', function(e) {
                if (e.key === 'Tab') {
                    App.trapFocus(e, modal);
                }
            });
        });
    },

    // 焦点陷阱
    trapFocus: function(e, container) {
        const focusableElements = container.querySelectorAll(
            'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
        );
        
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstFocusableElement) {
                lastFocusableElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusableElement) {
                firstFocusableElement.focus();
                e.preventDefault();
            }
        }
    },

    // 性能优化
    initPerformance: function() {
        // 懒加载图片
        App.initLazyLoading();
        
        // 预加载关键资源
        App.preloadResources();
    },

    // 懒加载图片
    initLazyLoading: function() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // 降级处理
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    },

    // 预加载资源
    preloadResources: function() {
        const criticalResources = [
            '/assets/fonts/main-font.woff2',
            '/assets/images/hero-image.jpg'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = resource.includes('.woff2') ? 'font' : 'image';
            if (resource.includes('.woff2')) {
                link.crossOrigin = 'anonymous';
            }
            document.head.appendChild(link);
        });
    },

    // 工具函数
    utils: {
        // 防抖函数
        debounce: function(func, wait, immediate) {
            let timeout;
            return function executedFunction() {
                const context = this;
                const args = arguments;
                const later = function() {
                    timeout = null;
                    if (!immediate) func.apply(context, args);
                };
                const callNow = immediate && !timeout;
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
                if (callNow) func.apply(context, args);
            };
        },

        // 节流函数
        throttle: function(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // 获取元素偏移量
        getOffset: function(element) {
            const rect = element.getBoundingClientRect();
            return {
                top: rect.top + window.pageYOffset,
                left: rect.left + window.pageXOffset
            };
        },

        // 检查元素是否在视口中
        isInViewport: function(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
    }
};

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});

// 页面加载完成后的优化
window.addEventListener('load', function() {
    // 移除加载动画
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 300);
    }
    
    // 性能监控
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('页面加载时间:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
    }
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('JavaScript错误:', e.error);
    // 可以在这里添加错误上报逻辑
});

// 导出App对象供其他脚本使用
window.App = App; 