// 1. تفعيل شريط التنقل العلوي وتغيير مظهره عند السكرول
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. التحكم في فتح وإغلاق القائمة الجانبية (Sidebar) في الموبايل
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarLinks = document.querySelectorAll('.sidebar a');

function toggleMenu() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}

menuToggle.addEventListener('click', toggleMenu);
sidebarOverlay.addEventListener('click', toggleMenu);

sidebarLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// 3. تأثير ظهور السيكشنز التتابعي (Scroll Reveal) وتحريك عدادات المهارات تلقائياً
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            const skillFills = entry.target.querySelectorAll('.skill-fill');
            if (skillFills.length > 0) {
                skillFills.forEach(fill => {
                    const targetWidth = fill.getAttribute('data-width');
                    fill.style.width = targetWidth + '%';
                });
            }
        }
    });
}, { 
    threshold: 0.1, 
    rootMargin: '0px 0px -40px 0px' 
});

revealElements.forEach(el => observer.observe(el));