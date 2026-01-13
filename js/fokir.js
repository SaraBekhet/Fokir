const filterButtons = document.querySelectorAll('.filter-buttons .btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.filter-buttons .active').classList.remove('active');
        button.classList.add('active');
        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});
const contactForm = document.getElementById('contactForm');
const themeToggle = document.getElementById('themeToggle');
const body = document.documentElement;
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.setAttribute('data-theme', currentTheme);
    updateIcon(currentTheme);
}
themeToggle.addEventListener('click', () => {
    let theme = body.getAttribute('data-theme');
    if (theme === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        updateIcon('light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateIcon('dark');
    }
});
function updateIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}
document.querySelectorAll('a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        }
    });
});
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});
function sanitizeInput(text) {
    const temp = document.createElement('div');
    temp.textContent = text;
    return temp.innerHTML;
}
let isSubmitting = false;
contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (isSubmitting) return;
    let isValid = true;
    const name = document.getElementById('userName');
    const email = document.getElementById('userEmail');
    const message = document.getElementById('userMessage');
    if (name.value.trim().length < 3) {
        name.classList.add('is-invalid');
        isValid = false;
    } else {
        name.classList.remove('is-invalid', 'is-valid');
        name.classList.add('is-valid');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.classList.add('is-invalid');
        isValid = false;
    } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
    }
    if (message.value.trim() === "") {
        message.classList.add('is-invalid');
        isValid = false;
    } else {
        message.classList.remove('is-invalid');
        message.classList.add('is-valid');
    }
    if (isValid) {
        isSubmitting = true;
        const submitBtn = contactForm.querySelector('button');
        submitBtn.disabled = true;
        const cleanName = sanitizeInput(name.value);
        const cleanMessage = sanitizeInput(message.value);
        console.log("Safe Submission:", { cleanName, cleanMessage });
        alert('Thank you! Your secure message has been sent successfully.');
        contactForm.reset();
        name.classList.remove('is-valid');
        email.classList.remove('is-valid');
        message.classList.remove('is-valid');
        setTimeout(() => {
            isSubmitting = false;
            submitBtn.disabled = false;
        }, 3000);
    }
});