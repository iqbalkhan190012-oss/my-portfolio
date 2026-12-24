// 1. Dynamic copyright year in footer
const yearSpan = document.getElementById("Year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// 2. Smooth scrolling for navbar links
document.querySelectorAll('.Navbar a').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
        document.querySelectorAll('.Navbar a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

// 3. Add Dark Mode toggle button via JavaScript
const nav = document.querySelector('.Navbar');
const toggleBtn = document.createElement('a');
toggleBtn.href = '#';
toggleBtn.textContent = 'Dark Mode';
toggleBtn.style.cursor = 'pointer';

const style = document.createElement('style');
style.textContent = `
    body.dark-mode {
        background-color: #121212 !important;
        color: #f1f1f1 !important;
    }
    body.dark-mode .Row {
        background-color: #1e1e1e !important;
        color: #f1f1f1 !important;
    }
    body.dark-mode footer {
        background-color: #0a0a0a !important;
        color: #ffffff !important;
    }
    body.dark-mode a {
        color: #90caf9 !important;
    }
`;
document.head.appendChild(style);

if (nav) {
    nav.appendChild(toggleBtn);
    toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('dark-mode');
        toggleBtn.textContent = document.body.classList.contains('dark-mode')
            ? 'Light Mode'
            : 'Dark Mode';
    });
}

// 4. Contact form validation and feedback
const contactForm = document.getElementById("ContactForm");
const formStatus = document.getElementById("FormStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("Name").value.trim();
        const email = document.getElementById("Email").value.trim();
        const message = document.getElementById("Message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill out all fields.";
            formStatus.style.color = "red";
            return;
        }

        formStatus.textContent = `Thank you, ${name}! Your message has been sent.`;
        formStatus.style.color = "green";
        contactForm.reset();
    });
}

console.log("Portfolio JavaScript loaded successfully.");
