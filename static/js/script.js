/* pour la bare de progression de la page statistique */
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(() => {
        document.querySelectorAll('.progress-bar').forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            bar.style.width = percentage + '%';
        });
    }, 200);
});



/* js pour le login */
document.addEventListener('DOMContentLoaded', function () {
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const passwordInput = document.getElementById('password');
            const icon = this.querySelector('i');

            if (passwordInput && icon) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    icon.classList.replace('ri-eye-line', 'ri-eye-off-line');
                } else {
                    passwordInput.type = 'password';
                    icon.classList.replace('ri-eye-off-line', 'ri-eye-line');
                }
            }
        });
    }
});


// Animated title rotation and simple login popup logic
document.addEventListener('DOMContentLoaded', function () {
    // Title rotation
    const phrases = [
        'Votre espace de lecture',
        'Découvrez et partagez vos livres préférés',
        'Explorez, empruntez, recommandez',
        'Une bibliothèque proche de chez vous'
    ];
    const titleEl = document.getElementById('animated-title');
    let idx = 0;
    if (titleEl) {
        setInterval(() => {
            idx = (idx + 1) % phrases.length;
            titleEl.style.opacity = 0;
            setTimeout(() => {
                titleEl.textContent = phrases[idx];
                titleEl.style.opacity = 1;
            }, 300);
        }, 3500);
    }

    // Role tab switching for login card
    const tabs = document.querySelectorAll('.tab-switch .btn');
    const identifierInput = document.getElementById('identifier_input');
    const hiddenIdentifier = document.getElementById('identifier');
    if (tabs && tabs.length) {
        tabs.forEach(btn => {
            btn.addEventListener('click', function () {
                tabs.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const role = this.getAttribute('data-role');
                // adjust placeholder
                if (identifierInput) {
                    identifierInput.placeholder = role === 'admin' ? 'Identifiant Admin (ex: Admin1) ou email' : 'Email ou identifiant';
                }
            });
        });
    }

    // On form submit: copy identifier_input value into identifier hidden field
    const loginForm = document.getElementById('login-form');
    if (loginForm && identifierInput && hiddenIdentifier) {
        loginForm.addEventListener('submit', function () {
            hiddenIdentifier.value = identifierInput.value;
        });
    }
});