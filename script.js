// Theme Management
let currentTheme = 'light';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeNavigation();
    initializeAnimations();
    showHome();
});

// Theme Toggle Functionality
function initializeTheme() {
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = themeBtn.querySelector('.theme-icon');
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('marcoPhotoTheme') || 'light';
    setTheme(savedTheme);
    
    themeBtn.addEventListener('click', function() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(currentTheme);
        localStorage.setItem('marcoPhotoTheme', currentTheme);
    });
}

function setTheme(theme) {
    currentTheme = theme;
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    
    if (theme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
    } else {
        body.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
    }
    
    // Add smooth transition effect
    body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        body.style.transition = '';
    }, 300);
}

// Navigation Functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
            updateActiveNavLink(this);
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        addFadeInAnimation(targetSection);
    }
}

function updateActiveNavLink(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Theme Detail Navigation
function showTheme(themeName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show theme detail section
    const themeDetail = document.getElementById(`${themeName}-detail`);
    if (themeDetail) {
        themeDetail.classList.add('active');
        addFadeInAnimation(themeDetail);
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
}

function showHome() {
    showSection('home');
    updateActiveNavLink(document.querySelector('.nav-link[href="#home"]'));
}

// Animation Functions
function initializeAnimations() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.theme-card, .concept-content, .about-content, .comparison-pair');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

function addFadeInAnimation(element) {
    element.classList.add('fade-in');
    setTimeout(() => {
        element.classList.remove('fade-in');
    }, 600);
}

// Smooth Scrolling for Navigation
function smoothScrollTo(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Image Loading and Placeholder Management
function initializeImagePlaceholders() {
    const placeholders = document.querySelectorAll('.placeholder-image');
    
    placeholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            // This is where you would implement image upload functionality
            console.log('Image placeholder clicked - ready for upload');
            showImageUploadModal(this);
        });
    });
}

function showImageUploadModal(placeholderElement) {
    // Create a simple modal for image upload
    const modal = document.createElement('div');
    modal.className = 'upload-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Upload Image</h3>
            <p>This placeholder is ready for your image upload.</p>
            <input type="file" accept="image/*" id="imageUpload">
            <div class="modal-buttons">
                <button onclick="closeUploadModal()">Cancel</button>
                <button onclick="uploadImage()">Upload</button>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: var(--bg-primary);
        padding: 2rem;
        border-radius: 15px;
        max-width: 400px;
        width: 90%;
        text-align: center;
    `;
    
    document.body.appendChild(modal);
    
    // Store reference to placeholder for later use
    modal.placeholderElement = placeholderElement;
}

function closeUploadModal() {
    const modal = document.querySelector('.upload-modal');
    if (modal) {
        modal.remove();
    }
}

function uploadImage() {
    const modal = document.querySelector('.upload-modal');
    const fileInput = document.getElementById('imageUpload');
    const file = fileInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Replace placeholder with actual image
            const placeholder = modal.placeholderElement;
            placeholder.innerHTML = `<img src="${e.target.result}" alt="Uploaded image" style="width: 100%; height: 100%; object-fit: cover;">`;
            placeholder.style.background = 'none';
        };
        reader.readAsDataURL(file);
    }
    
    closeUploadModal();
}

// Initialize image placeholders when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeImagePlaceholders();
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close modals
    if (e.key === 'Escape') {
        closeUploadModal();
    }
    
    // Arrow keys for theme navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const currentSection = document.querySelector('.section.active');
        if (currentSection && currentSection.id.includes('detail')) {
            e.preventDefault();
            navigateThemeDetail(e.key === 'ArrowRight' ? 1 : -1);
        }
    }
});

function navigateThemeDetail(direction) {
    const themes = ['food', 'travel'];
    const currentTheme = document.querySelector('.theme-detail.active');
    
    if (currentTheme) {
        const currentIndex = themes.indexOf(currentTheme.id.replace('-detail', ''));
        const newIndex = (currentIndex + direction + themes.length) % themes.length;
        showTheme(themes[newIndex]);
    }
}

// Performance Optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const handleScroll = debounce(function() {
    // Add any scroll-based functionality here
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        if (currentTheme === 'dark') {
            navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        }
    } else {
        navbar.style.background = 'var(--bg-primary)';
    }
}, 10);

window.addEventListener('scroll', handleScroll);

// Mobile Menu Toggle (for future mobile optimization)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-active');
}

// Add mobile menu styles dynamically
const mobileStyles = `
@media (max-width: 768px) {
    .nav-menu {
        position: fixed;
        top: 80px;
        left: -100%;
        width: 100%;
        height: calc(100vh - 80px);
        background: var(--bg-primary);
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding-top: 2rem;
        transition: left 0.3s ease;
    }
    
    .nav-menu.mobile-active {
        left: 0;
    }
    
    .nav-menu .nav-link {
        font-size: 1.2rem;
        margin: 1rem 0;
    }
}
`;

// Inject mobile styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileStyles;
document.head.appendChild(styleSheet);

// Utility Functions
function getCurrentTheme() {
    return currentTheme;
}

function setActiveSection(sectionId) {
    showSection(sectionId);
}

// Export functions for potential external use
window.MarcoPhoto = {
    showTheme,
    showHome,
    setTheme,
    getCurrentTheme,
    setActiveSection
};

