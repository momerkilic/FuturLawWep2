// Dil çevirileri
const translations = {
    'tr': {
        // Header
        'firm-name': 'KILIÇ LAW FIRM',
        'lawyer-name': 'Ömer Kılıç',
        'tagline': 'Profesyonel ve Güvenilir Hukuki Çözümler',
        'btn-contact': 'İletişime Geçin',
        // Sidebar Menu
        'menu-title': 'Hizmetlerimiz',
        'menu-miras': 'Miras Hukuku',
        'menu-enerji': 'Enerji Hukuku',
        'menu-sozlesme': 'Sözleşme Hukuku',
        'menu-is': 'İş Hukuku',
        'menu-ticaret': 'Ticaret Hukuku',
        'menu-ceza': 'Ceza Hukuku',
        // Contact Section
        'contact-title': 'İletişim',
        'contact-adres': 'Adres',
        'contact-telefon': 'Telefon',
        'contact-eposta': 'E-posta',
        // About Section
        'about-title': 'Hakkımda',
        'about-text-1': '<span class="highlight">KILIÇ LAW FIRM</span> olarak, alanında uzmanlaşmış tek kişilik bir hukuk bürosuyuz. 2025 yılından bu yana çeşitli hukuk dallarında müvekkillerimize profesyonel danışmanlık ve savunma hizmeti sunmaktayız.',
        'about-text-2': 'Müvekkillerimizin haklarını korumak ve en iyi sonucu elde etmek için titizlikle çalışıyoruz. Her dava, her müşteri bizim için eşsizdir ve bu nedenle her zaman özgün çözümler geliştiririz.',
        'about-text-3': 'Güven, şeffaflık ve dürüstlük ilkelerimiz doğrultusunda, her zaman en yüksek etik değerlere bağlı kalıyoruz.',
        // Footer
        'footer-text': '&copy; 2025 KILIÇ LAW FIRM. Tüm hakları saklıdır.',
        // Language Toggle Button Text
        'language-toggle-text': 'EN'
    },
    'en': {
        // Header
        'firm-name': 'KILIÇ LAW FIRM',
        'lawyer-name': 'Ömer Kılıç',
        'tagline': 'Professional and Reliable Legal Solutions',
        'btn-contact': 'Contact Us',
        // Sidebar Menu
        'menu-title': 'Our Services',
        'menu-miras': 'Inheritance Law',
        'menu-enerji': 'Energy Law',
        'menu-sozlesme': 'Contract Law',
        'menu-is': 'Labor Law',
        'menu-ticaret': 'Commercial Law',
        'menu-ceza': 'Criminal Law',
        // Contact Section
        'contact-title': 'Contact',
        'contact-adres': 'Address',
        'contact-telefon': 'Phone',
        'contact-eposta': 'Email',
        // About Section
        'about-title': 'About',
        'about-text-1': 'As <span class="highlight">KILIÇ LAW FIRM</span>, we are a specialized single-person law office. Since 2025, we have been providing professional consulting and defense services to our clients in various fields of law.',
        'about-text-2': 'We work meticulously to protect the rights of our clients and achieve the best results. Every case, every client is unique for us, and therefore we always develop original solutions.',
        'about-text-3': 'In line with our principles of trust, transparency and honesty, we always adhere to the highest ethical values.',
        // Footer
        'footer-text': '&copy; 2025 KILIÇ LAW FIRM. All rights reserved.',
        // Language Toggle Button Text
        'language-toggle-text': 'TR'
    }
};

// Function to change language
function changeLanguage(lang) {
    // Save the selected language to localStorage
    localStorage.setItem('language', lang);
    
    // Get all elements that need to be translated
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    
    elementsToTranslate.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (key === 'about-text-1' || key === 'about-text-2' || key === 'about-text-3') {
                 element.innerHTML = translations[lang][key];
            } else {
                 element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update the language toggle button text
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        const icon = languageToggle.querySelector('i');
        const textNode = languageToggle.childNodes[1]; // The text node "EN" or "TR"
        if (textNode && textNode.nodeType === Node.TEXT_NODE) {
            textNode.textContent = ` ${translations[lang]['language-toggle-text']}`;
        }
    }
    
    // Reload the currently active content
    const activeMenuItem = document.querySelector('.menu-item.active');
    if (activeMenuItem) {
        const contentName = activeMenuItem.getAttribute('data-content');
        loadContent(contentName);
    }
}

// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const languageToggle = document.getElementById('languageToggle');
    const contentDiv = document.getElementById('contentDiv');
    
    // Check for saved theme or default to light
    let currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeIcon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    
    // Check for saved language or default to tr
    let currentLanguage = localStorage.getItem('language') || 'tr';
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeIcon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
    
    // Toggle language on button click
    languageToggle.addEventListener('click', function() {
        currentLanguage = localStorage.getItem('language') || 'tr';
        const newLanguage = currentLanguage === 'tr' ? 'en' : 'tr';
        changeLanguage(newLanguage);
    });
    
    // Smooth scroll for navigation links (excluding sidebar links)
    document.querySelectorAll('a[href^="#"]:not(.menu a)').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Sidebar menu functionality
    async function loadContent(contentName) {
        const lang = localStorage.getItem('language') || 'tr';
        const contentFile = `${contentName}_${lang}.html`;

        try {
            const response = await fetch(contentFile);
            if (!response.ok) {
                // If language specific file is not found, try to load the default .html file
                const fallbackResponse = await fetch(`${contentName}.html`);
                if (!fallbackResponse.ok) {
                    throw new Error(`HTTP error! status: ${fallbackResponse.status}`);
                }
                const data = await fallbackResponse.text();
                contentDiv.innerHTML = data;
            } else {
                const data = await response.text();
                contentDiv.innerHTML = data;
            }
        } catch (error) {
            console.error('İçerik yüklenirken bir hata oluştu:', error);
            contentDiv.innerHTML = '<p>İçerik yüklenirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.</p>';
        }
    }
    
    document.querySelectorAll('.menu-item').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const contentFile = this.getAttribute('data-content');
            
            // Update active state
            document.querySelectorAll('.menu-item').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            
            // Load content
            loadContent(contentFile);
        });
    });
    
    // Add hover effects to contact items
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.boxShadow = '0 5px 20px rgba(100, 255, 218, 0.2)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.boxShadow = 'none';
        });
    });
    
    // Load initial content
    const initialContent = document.querySelector('.menu-item.active').getAttribute('data-content');
    loadContent(initialContent);
    
    // Apply the saved language on page load
    changeLanguage(currentLanguage);

    // Scroll to Top Button functionality
    });

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}