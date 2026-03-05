// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Typing Effect
const typingText = document.querySelector('.typing-text');
const words = [
    'Fresh Graduate IT',
    'Digital Technology',
    'Web Developer',
    'Tech Enthusiast'
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;
    
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}

if (typingText) {
    setTimeout(typeEffect, 1000);
}

// Projects Data - 3 Projects (1 each category)
const projects = [
    // Mobile App
    {
        id: 1,
        title: "Aplikasi E-Commerce Muslim",
        category: "mobile",
        image: "assets/images/project1.png",
        description: "Mobile app untuk jual beli produk muslim menggunakan Flutter & Firebase",
        technologies: ["Flutter", "Firebase", "Android", "iOS"]
    },

    // Desktop Software
    {
        id: 2,
        title: "Sistem POS Restoran",
        category: "desktop",
        image: "assets/images/project2.png",
        description: "Point of Sale system untuk restoran dengan laporan jualan menggunakan Java",
        technologies: ["Java", "MySQL", "NetBeans", "JasperReports"]
    },

    // Website System
    {
        id: 3,
        title: "Sistem Tempahan Hotel",
        category: "web",
        image: "assets/images/project3.png",
        description: "Website tempahan bilik hotel dengan sistem pembayaran online",
        technologies: ["PHP", "MySQL", "Bootstrap", "AJAX"]
    }
];

// Load Projects function
function loadProjects() {
    const projectGrid = document.getElementById('projectGrid');
    if (!projectGrid) {
        console.log('Project grid not found!');
        return;
    }

    let html = '';
    projects.forEach(project => {
        html += `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" 
                         onerror="this.src='https://via.placeholder.com/300x200?text=${project.title}'">
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    });
    
    projectGrid.innerHTML = html;
    console.log('Projects loaded successfully!');
}

// Filter Projects
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
            setTimeout(() => {
                project.style.opacity = '1';
                project.style.transform = 'scale(1)';
            }, 10);
        } else {
            project.style.opacity = '0';
            project.style.transform = 'scale(0.8)';
            setTimeout(() => {
                project.style.display = 'none';
            }, 300);
        }
    });
}

// Initialize projects when page loads
window.addEventListener('load', function() {
    loadProjects();
    
    // Add filter event listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterProjects(e.target.dataset.filter);
        });
    });
});

// Smooth Scroll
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

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#ffffff';
            navbar.style.backdropFilter = 'none';
        }
    }
});

// Active Navigation on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: #4f46e5;
    }
    .nav-menu a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);