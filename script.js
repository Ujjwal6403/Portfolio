// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Dark mode toggle functionality
function createDarkModeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'dark-mode-toggle';
    toggle.innerHTML = '<i class="fas fa-moon"></i>';
    toggle.title = 'Toggle Dark Mode';
    
    // Add to navbar
    const navContainer = document.querySelector('.nav-container');
    navContainer.appendChild(toggle);
    
    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        if (isDark) {
            toggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            toggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const skillCards = document.querySelectorAll('.skill-card');
    const projectCards = document.querySelectorAll('.project-card');
    const educationItems = document.querySelectorAll('.education-content');
    const contactItems = document.querySelectorAll('.contact-item');

    skillCards.forEach(card => observer.observe(card));
    projectCards.forEach(card => observer.observe(card));
    educationItems.forEach(item => observer.observe(item));
    contactItems.forEach(item => observer.observe(item));
    
    // Initialize dark mode toggle
    createDarkModeToggle();
    
    // Initialize progress bar animations
    animateProgressBars();
});

// Progress bar animation function
function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percentage = entry.target.getAttribute('data-percentage');
                entry.target.style.width = percentage + '%';
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressFills.forEach(fill => {
        progressObserver.observe(fill);
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual email service)
    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Create a more dramatic typing effect for the new name structure
        const heroName = heroTitle.querySelector('.hero-name');
        const heroSurname = heroTitle.querySelector('.hero-surname');
        
        if (heroName && heroSurname) {
            // Type the first name
            typeWriter(heroName, heroName.textContent, 100);
            
            // Type the surname after a delay
            setTimeout(() => {
                typeWriter(heroSurname, heroSurname.textContent, 100);
            }, 1500);
        }
    }
});

// Skills counter animation
function animateCounters() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + '+';
        }, 30);
    });
}

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector('.about');
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (aboutSection) {
    aboutObserver.observe(aboutSection);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.profile-image');
    
    if (hero && heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation and dark mode toggle
const style = document.createElement('style');
style.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    .dark-mode-toggle {
        background: none;
        border: none;
        color: #333;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: all 0.3s ease;
        margin-left: 1rem;
    }
    
    .dark-mode-toggle:hover {
        background: rgba(74, 144, 226, 0.1);
        color: #4A90E2;
    }
    
    /* Dark mode styles */
    body.dark-mode {
        background: #1a1a1a;
        color: #ffffff;
    }
    
    body.dark-mode .navbar {
        background: rgba(26, 26, 26, 0.95) !important;
    }
    
    body.dark-mode .nav-link {
        color: #ffffff;
    }
    
    body.dark-mode .nav-link:hover {
        color: #4A90E2;
    }
    
    body.dark-mode .section-title {
        color: #ffffff;
    }
    
    body.dark-mode .about {
        background: #2a2a2a;
    }
    
    body.dark-mode .about-text p {
        color: #cccccc;
    }
    
    body.dark-mode .stat {
        background: #333333;
        color: #ffffff;
    }
    
    body.dark-mode .skill-card {
        background: #333333;
        border-color: #444444;
    }
    
    body.dark-mode .skill-card h3 {
        color: #ffffff;
    }
    
    body.dark-mode .projects {
        background: #2a2a2a;
    }
    
    body.dark-mode .project-card {
        background: #333333;
    }
    
    body.dark-mode .project-content h3 {
        color: #ffffff;
    }
    
    body.dark-mode .project-description {
        color: #cccccc;
    }
    
    body.dark-mode .education-content {
        background: #333333;
    }
    
    body.dark-mode .education-content h3 {
        color: #ffffff;
    }
    
    body.dark-mode .certificates {
        background: #2a2a2a;
    }
    
    body.dark-mode .certificate-card {
        background: #333333;
    }
    
    body.dark-mode .certificate-card h3 {
        color: #ffffff;
    }
    
    body.dark-mode .certificate-description {
        color: #cccccc;
    }
    
    body.dark-mode .contact-item {
        background: #333333;
    }
    
    body.dark-mode .contact-item h3 {
        color: #ffffff;
    }
    
    body.dark-mode .contact-item p {
        color: #cccccc;
    }
    
    body.dark-mode .contact-form {
        background: #333333;
    }
    
    body.dark-mode .form-group input,
    body.dark-mode .form-group textarea {
        background: #444444;
        border-color: #555555;
        color: #ffffff;
    }
    
    body.dark-mode .form-group input:focus,
    body.dark-mode .form-group textarea:focus {
        border-color: #4A90E2;
    }
    
    body.dark-mode .footer {
        background: #000000;
    }
    
    body.dark-mode .dark-mode-toggle {
        color: #ffffff;
    }
`;
document.head.appendChild(style);

// Add active class to current navigation item
function updateActiveNavItem() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavItem);

// Add CSS for active navigation
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: #4A90E2 !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(navStyle);

// Add scroll to top functionality
function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.title = 'Scroll to top';
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', () => {
    createScrollToTop();
});

// Add scroll to top styles
const scrollToTopStyle = document.createElement('style');
scrollToTopStyle.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #4A90E2;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .scroll-to-top.show {
        opacity: 1;
        visibility: visible;
    }
    
    .scroll-to-top:hover {
        background: #357ABD;
        transform: translateY(-3px);
    }
    
    body.dark-mode .scroll-to-top {
        background: #4A90E2;
    }
`;
document.head.appendChild(scrollToTopStyle);

// Download resume function
function downloadResume() {
    // Create a simple resume content (you can replace this with an actual PDF file)
    const resumeContent = `
UJWAL NARKHEDE
MCA Student & Developer

CONTACT INFORMATION
Email: ujjwalnarkhede2003@gmail.com
Phone: +91 9067970396
Location: At. post takarkhed tq nandura dist buldhana, Buldhana, India
GitHub: github.com/Ujjwal6403
LinkedIn: linkedin.com/in/ujjwal-narkhede-084a8926b

EDUCATION
Master of Computer Application (MCA)
Institute of Industrial and Computer Management and Research (IICMR)
August 2024 - Present | Pune, Maharashtra, India

Bachelor of Computer Application (BCA)
Prof Ramkrishna more college akurdi, pune
August 2021 - April 2024 | Pune, Maharashtra, India
CGPA: 6.75

TECHNICAL SKILLS
• Programming Languages: HTML, CSS, JavaScript, Python, Java, C/C++
• Web Development: PHP, MySQL, React.js, Node.js
• Data Analysis: Power BI, DAX, SQL
• Mobile Development: Android
• Tools & Technologies: Git, VS Code, Eclipse

PROJECTS
Online Grocery and Vaggies Store (August 2024 - November 2024)
• Developed a dynamic web-based grocery shopping platform
• Technologies: PHP, JavaScript, HTML/CSS, MySQL

Task Management Application (June 2024 - July 2024)
• Created a comprehensive task management system with user authentication
• Technologies: React.js, Node.js, MongoDB, Express.js

Weather Forecast Application (April 2024 - May 2024)
• Built a responsive weather application with OpenWeatherMap API
• Technologies: JavaScript, HTML/CSS, Weather API, Geolocation

Sales Data Analysis Dashboard (February 2024 - March 2024)
• Developed interactive dashboard for analyzing sales data using Power BI
• Technologies: Power BI, DAX, SQL, Data Modeling

CERTIFICATIONS
Pre-placement Activity by Marvellous Infosystem, Pune
February 2022 - June 2022
• Proficient in C, C++, and Java programming languages
• Strong understanding of object-oriented concepts and data structures
• Skilled in MySQL for database management

LANGUAGES
• English (Professional)
• Hindi (Native)
• Marathi (Native)
    `;
    
    // Create a blob with the resume content
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ujwal_Narkhede_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Show notification
    showNotification('Resume downloaded successfully!', 'success');
}
