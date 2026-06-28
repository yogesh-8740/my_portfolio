// frontend/js/skills.js
// Fetches skills from GET /api/skills, groups them by category, and animates progress bars

document.addEventListener('DOMContentLoaded', fetchSkills);

async function fetchSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/skills`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Failed to load skills');
        }

        renderSkills(container, result.data);
    } catch (error) {
        console.error('Error loading skills:', error);
        container.innerHTML = `<p class="error-text">Unable to load skills right now. Please try again later.</p>`;
    }
}

function renderSkills(container, skills) {
    // Group skills by category, preserving first-seen order
    const grouped = {};
    skills.forEach((skill) => {
        if (!grouped[skill.category]) grouped[skill.category] = [];
        grouped[skill.category].push(skill);
    });

    container.innerHTML = Object.entries(grouped)
        .map(
            ([category, items]) => `
        <div class="skill-category reveal">
            <h3 class="skill-category-title">${category}</h3>
            ${items
                .map(
                    (skill) => `
                <div class="skill-item">
                    <div class="skill-item-top">
                        <span>${skill.name}</span>
                        <span>${skill.proficiency}%</span>
                    </div>
                    <div class="skill-bar-bg">
                        <div class="skill-bar-fill" data-width="${skill.proficiency}"></div>
                    </div>
                </div>
            `
                )
                .join('')}
        </div>
    `
        )
        .join('');

    animateBarsOnScroll();
    triggerReveal();
}

// Animate each bar's width when it scrolls into view
function animateBarsOnScroll() {
    const bars = document.querySelectorAll('.skill-bar-fill');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = `${bar.dataset.width}%`;
                    observer.unobserve(bar);
                }
            });
        },
        { threshold: 0.3 }
    );

    bars.forEach((bar) => observer.observe(bar));
}

function triggerReveal() {
    const revealEls = document.querySelectorAll('.reveal:not(.visible)');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
}
