// frontend/js/projects.js
// Fetches projects from GET /api/projects and renders project cards

document.addEventListener('DOMContentLoaded', fetchProjects);

async function fetchProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    try {
        const response = await fetch(`${API_BASE_URL}/projects`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Failed to load projects');
        }

        renderProjects(grid, result.data);
    } catch (error) {
        console.error('Error loading projects:', error);
        grid.innerHTML = `<p class="error-text">Unable to load projects right now. Please try again later.</p>`;
    }
}

function renderProjects(grid, projects) {
    if (!projects.length) {
        grid.innerHTML = `<p class="loading-text">No projects available yet.</p>`;
        return;
    }

    grid.innerHTML = projects
        .map(
            (project) => `
        <div class="project-card">
            <img
                src="${project.image_url}"
                alt="${project.title}"
                class="project-img"
                onerror="this.src='/images/project-placeholder.svg'"
            />
            <div class="project-body">
                <span class="project-duration">${project.duration || ''}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.technologies
                        .split(',')
                        .map((t) => `<span class="tech-tag">${t.trim()}</span>`)
                        .join('')}
                </div>
                <div class="project-links">
                    ${
                        project.github_link
                            ? `<a href="${project.github_link}" target="_blank" rel="noopener noreferrer">GitHub</a>`
                            : ''
                    }
                    ${
                        project.live_link
                            ? `<a href="${project.live_link}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
                            : ''
                    }
                </div>
            </div>
        </div>
    `
        )
        .join('');

    animateCardsIn();
}

// Fade/slide each card in as it scrolls into view
function animateCardsIn() {
    const cards = document.querySelectorAll('.project-card');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 80);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));
}
