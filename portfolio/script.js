// script.js – active link + contact form handling

document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    // highlight active section on scroll
    function setActiveLink() {
        let current = '';
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // nav offset
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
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

    window.addEventListener('scroll', setActiveLink);
    setActiveLink(); // on load

    // smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                window.scrollTo({
                    top: targetEl.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const feedback = document.getElementById('formFeedback');

            if (name === '' || email === '' || message === '') {
                feedback.textContent = '❌ All fields are required.';
                feedback.style.color = '#ff6b6b';
                return;
            }

            if (!email.includes('@') || !email.includes('.')) {
                feedback.textContent = '❌ Please enter a valid email.';
                feedback.style.color = '#ff6b6b';
                return;
            }

            // success simulation
            feedback.textContent = '✓ Message sent (demo). I’ll reply soon!';
            feedback.style.color = '#7c4dff';
            contactForm.reset();
        });
    }
});