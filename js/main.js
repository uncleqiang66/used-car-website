/**
 * 星驰二手车官网 - 主要交互脚本
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initContactForm();
    initProductFilter();
    initSmoothScroll();
    initScrollEffects();
});

/**
 * 导航栏功能
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        // 移动端菜单切换
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // 切换汉堡菜单动画
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
        
        // 点击菜单项后关闭移动端菜单
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            });
        });
    }
    
    // 导航栏滚动效果
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 添加/移除阴影
        if (currentScroll > 10) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '';
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * 联系表单功能
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 清除之前的错误信息
        clearErrors();
        
        // 获取表单数据
        const formData = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            company: document.getElementById('company').value.trim(),
            interest: document.getElementById('interest').value,
            budget: document.getElementById('budget').value,
            message: document.getElementById('message').value.trim(),
            agree: document.getElementById('agree').checked
        };
        
        // 验证表单
        let isValid = true;
        
        // 验证姓名
        if (!formData.name) {
            showError('nameError', '请输入您的姓名');
            isValid = false;
        } else if (formData.name.length < 2) {
            showError('nameError', '姓名至少需要2个字符');
            isValid = false;
        }
        
        // 验证手机号
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!formData.phone) {
            showError('phoneError', '请输入您的手机号码');
            isValid = false;
        } else if (!phoneRegex.test(formData.phone)) {
            showError('phoneError', '请输入正确的手机号码');
            isValid = false;
        }
        
        // 验证同意条款
        if (!formData.agree) {
            alert('请阅读并同意隐私政策和服务条款');
            isValid = false;
        }
        
        if (!isValid) return;
        
        // 显示加载状态
        const submitBtn = contactForm.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;
        
        // 模拟提交（实际项目中这里应该调用后端API）
        setTimeout(function() {
            // 保存数据到本地存储（演示用）
            saveFormData(formData);
            
            // 隐藏表单，显示成功消息
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // 重置按钮状态
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
            
            // 滚动到成功消息
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1500);
    });
    
    // 实时验证
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            const error = document.getElementById('nameError');
            if (this.value.trim() && this.value.trim().length < 2) {
                showError('nameError', '姓名至少需要2个字符');
            } else {
                error.textContent = '';
            }
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const error = document.getElementById('phoneError');
            const phoneRegex = /^1[3-9]\d{9}$/;
            if (this.value.trim() && !phoneRegex.test(this.value.trim())) {
                showError('phoneError', '请输入正确的手机号码');
            } else {
                error.textContent = '';
            }
        });
    }
}

/**
 * 显示错误信息
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

/**
 * 清除所有错误信息
 */
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

/**
 * 保存表单数据到本地存储
 */
function saveFormData(data) {
    // 获取已有的提交记录
    let submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    
    // 添加新记录
    data.submitTime = new Date().toISOString();
    data.id = Date.now();
    submissions.push(data);
    
    // 保存到本地存储
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    // 同时在控制台输出（方便调试）
    console.log('表单提交成功:', data);
}

/**
 * 重置表单
 */
function resetForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (contactForm && successMessage) {
        contactForm.reset();
        contactForm.style.display = 'block';
        successMessage.style.display = 'none';
        clearErrors();
    }
}

/**
 * 产品筛选功能
 */
function initProductFilter() {
    const brandFilter = document.getElementById('brandFilter');
    const priceFilter = document.getElementById('priceFilter');
    const typeFilter = document.getElementById('typeFilter');
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;
    
    const productCards = productsGrid.querySelectorAll('.product-card');
    
    function filterProducts() {
        const brand = brandFilter ? brandFilter.value : 'all';
        const price = priceFilter ? priceFilter.value : 'all';
        const type = typeFilter ? typeFilter.value : 'all';
        
        productCards.forEach(card => {
            const cardBrand = card.dataset.brand;
            const cardPrice = card.dataset.price;
            const cardType = card.dataset.type;
            
            let show = true;
            
            if (brand !== 'all' && cardBrand !== brand) {
                show = false;
            }
            
            if (price !== 'all' && cardPrice !== price) {
                show = false;
            }
            
            if (type !== 'all' && cardType !== type) {
                show = false;
            }
            
            // 动画效果
            if (show) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // 绑定筛选事件
    if (brandFilter) brandFilter.addEventListener('change', filterProducts);
    if (priceFilter) priceFilter.addEventListener('change', filterProducts);
    if (typeFilter) typeFilter.addEventListener('change', filterProducts);
}

/**
 * 平滑滚动
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * 滚动动画效果
 */
function initScrollEffects() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll(
        '.feature-card, .product-card, .contact-info-item'
    );
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/**
 * 导出函数供全局使用
 */
window.resetForm = resetForm;
