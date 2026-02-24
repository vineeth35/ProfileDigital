// Initialize Animate On Scroll
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 50
});

// Navbar background change on scroll
window.addEventListener('scroll', function () {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth Scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});

// Contact Form Interaction (Mock)
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const originalText = btn.innerText;

    // Simple feedback animation
    btn.innerText = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = 'Message Sent!';
        btn.classList.replace('btn-m-primary', 'btn-success');
        this.reset();

        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.replace('btn-success', 'btn-m-primary');
            btn.disabled = false;
        }, 3000);
    }, 1500);
});

// Project Modal Content Logic
// Project Modal Content Logic
const projectData = {
    'Staff Management System': {
        title: 'Staff Management System',
        category: 'Full Stack | Secure CRUD',
        tagline: 'Streamlined staff record handling with role-based access control and secure API architecture.',
        image: 'staff.png',
        abstract: 'A comprehensive staff management solution designed to handle large-scale organizational data with precision. It features a robust role-based access control system to ensure data integrity and security.',
        skills: ['Node.js', 'Express', 'MySQL', 'JWT Authentication', 'RESTful API'],
        outcome: 'Successfully reduced manual record-keeping time by 60% and secured sensitive employee data behind high-level encryption.',
        github: 'https://github.com/vineeth35/staff-management'
    },
    'AI Employee Management System': {
        title: 'AI Employee Management System',
        category: 'Full Stack + AI Security',
        tagline: 'Leveraging AI for smarter workforce optimization with encrypted data layers.',
        image: 'employee.png',
        abstract: 'An intelligent workforce optimization platform that uses predictive modeling to analyze employee performance and provide decision support for resource allocation.',
        skills: ['Python', 'React', 'FastAPI', 'TensorFlow', 'PostgreSQL'],
        outcome: 'Improved resource allocation efficiency by 35% and provided real-time predictive insights for management.',
        github: 'https://github.com/vineeth35/ai-employee-system'
    },
    'AI Energy Predictor': {
        title: 'AI Energy Predictor',
        category: 'Data Science | AI',
        tagline: 'Forecasting residential energy consumption using historical data patterns.',
        image: 'energy_predictor.jpg',
        abstract: 'A machine learning project aimed at predicting domestic energy usage. By analyzing historical consumption patterns and external factors, it provides accurate forecasts for better energy management.',
        skills: ['Python', 'Scikit-Learn', 'Pandas', 'Flask', 'Data Visualization'],
        outcome: 'Achieved a 92% accuracy rate in predicting peak energy demand, helping households optimize their consumption.',
        github: 'https://github.com/vineeth35/energy-predictor'
    },
    'MERN Student System': {
        title: 'MERN Student System',
        category: 'MERN Stack',
        tagline: 'Highly scalable student information system built for performance.',
        image: 'student.png',
        abstract: 'A modern student information system built on the MERN stack. It provides a seamless interface for managing student records, grades, and administrative tasks in a scalable cloud environment.',
        skills: ['MongoDB', 'Express', 'React', 'Node.js', 'Redux'],
        outcome: 'Deployed a scalable system capable of handling 10,000+ active student records with sub-second response times.',
        github: 'https://github.com/vineeth35/mern-student-system'
    }
};


document.querySelectorAll('.m-card a').forEach(link => {
    link.addEventListener('click', function (e) {
        if (this.innerText.includes('View Case Study')) {
            e.preventDefault();
            const card = this.closest('.m-card');
            const title = card.querySelector('h3').innerText;
            const data = projectData[title];

            if (data) {
                document.getElementById('modalTitle').innerText = data.title;
                document.getElementById('modalCategory').innerText = data.category;
                document.getElementById('modalTagline').innerText = data.tagline;
                document.getElementById('modalAbstract').innerText = data.abstract;
                document.getElementById('modalOutcome').innerText = data.outcome;

                // Populate Skills
                const skillsContainer = document.getElementById('modalSkills');
                skillsContainer.innerHTML = '';
                data.skills.forEach(skill => {
                    const badge = document.createElement('span');
                    badge.className = 'badge border border-secondary text-white px-3 py-2 rounded-pill small fw-bold';
                    badge.innerText = skill;
                    skillsContainer.appendChild(badge);
                });

                // Populate GitHub Link
                const githubBtn = document.getElementById('modalGithub');
                githubBtn.href = data.github;

                const visualPlaceholder = document.getElementById('modalImageContainer');
                if (data.image) {
                    visualPlaceholder.style.backgroundImage = `url('${data.image}')`;
                    visualPlaceholder.style.backgroundSize = 'contain';
                    visualPlaceholder.style.backgroundRepeat = 'no-repeat';
                    visualPlaceholder.style.backgroundPosition = 'center';
                    visualPlaceholder.style.backgroundColor = 'var(--bg-secondary)';
                    visualPlaceholder.innerHTML = '';
                }
                else {
                    visualPlaceholder.style.backgroundImage = 'none';
                    visualPlaceholder.style.backgroundColor = 'var(--bg-tertiary)';
                    visualPlaceholder.innerHTML = '<span class="text-primary h3">Project Visual</span>';
                }

                const myModal = new bootstrap.Modal(document.getElementById('projectModal'));
                myModal.show();
            }
        }
    });
});
// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.classList.replace('bi-moon-stars', 'bi-sun');
        themeToggle.classList.replace('btn-outline-secondary', 'btn-outline-dark');
    } else {
        themeIcon.classList.replace('bi-sun', 'bi-moon-stars');
        themeToggle.classList.replace('btn-outline-dark', 'btn-outline-secondary');
    }
}
