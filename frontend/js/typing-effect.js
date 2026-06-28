// frontend/js/typing-effect.js
// Animated typing effect for the hero role text on the homepage

document.addEventListener('DOMContentLoaded', () => {
    const roleEl = document.getElementById('typing-role');
    if (!roleEl) return;

    const roles = [
        'Full Stack Developer',
        'Java & Spring Boot Developer',
        'React.js Enthusiast',
        'Problem Solver'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.textContent = '\u00A0';
    roleEl.parentElement.appendChild(cursor);

    function type() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            roleEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            roleEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        const speed = isDeleting ? 50 : 90;
        setTimeout(type, speed);
    }

    type();
});
