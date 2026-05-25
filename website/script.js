// ============================================================
// 滾動動畫 & 互動效果
// ============================================================

// 滾動時淡入元素
document.addEventListener('DOMContentLoaded', () => {
    // 為需要動畫的元素加上 fade-in class
    const animatedElements = document.querySelectorAll(
        '.about-card, .work-card, .contact-form, .section-title'
    );
    animatedElements.forEach(el => el.classList.add('fade-in'));

    // Intersection Observer 偵測元素進入視窗
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 導航列滾動效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.85)';
        }
    });

    // 表單送出（練習用，僅顯示提示）
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('這是練習網站，表單未實際送出。');
    });
});
