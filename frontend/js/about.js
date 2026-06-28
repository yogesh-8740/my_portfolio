// frontend/js/about.js
// Fetches profile + education data from GET /api/about and renders it

document.addEventListener('DOMContentLoaded', fetchAboutData);

async function fetchAboutData() {
    const objectiveEl = document.getElementById('about-objective');
    const timelineEl = document.getElementById('education-timeline');

    if (!objectiveEl && !timelineEl) return;

    try {
        const response = await fetch(`${API_BASE_URL}/about`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Failed to load about data');
        }

        const { objective, education } = result.data;

        if (objectiveEl) {
            objectiveEl.textContent = objective;
        }

        if (timelineEl && Array.isArray(education)) {
            timelineEl.innerHTML = education
                .map(
                    (item) => `
                <div class="timeline-item reveal">
                    <span class="duration">${item.duration}</span>
                    <h4>${item.degree}</h4>
                    <p>${item.institute} ${item.score ? '&middot; ' + item.score : ''}</p>
                </div>
            `
                )
                .join('');
            initRevealForNewNodes();
        }
    } catch (error) {
        console.error('Error loading about data:', error);
        if (timelineEl) {
            timelineEl.innerHTML = `<p class="error-text">Unable to load education details right now.</p>`;
        }
    }
}

// Re-trigger the IntersectionObserver-based reveal for dynamically added nodes
function initRevealForNewNodes() {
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
        { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
}
