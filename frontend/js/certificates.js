// frontend/js/certificates.js
// Fetches certifications from GET /api/certificates and renders cards

document.addEventListener('DOMContentLoaded', fetchCertificates);

async function fetchCertificates() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;

    try {
        const response = await fetch(`${API_BASE_URL}/certificates`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Failed to load certificates');
        }

        renderCertificates(grid, result.data);
    } catch (error) {
        console.error('Error loading certificates:', error);
        grid.innerHTML = `<p class="error-text">Unable to load certifications right now. Please try again later.</p>`;
    }
}

function renderCertificates(grid, certificates) {
    if (!certificates.length) {
        grid.innerHTML = `<p class="loading-text">No certifications added yet.</p>`;
        return;
    }

    grid.innerHTML = certificates
        .map(
            (cert, index) => `
        <div class="cert-card reveal">
            <div class="cert-icon">${index + 1}</div>
            <div>
                <h4>${cert.title}</h4>
                <span>${cert.issuer}</span>
                ${cert.description ? `<p>${cert.description}</p>` : ''}
            </div>
        </div>
    `
        )
        .join('');

    triggerReveal();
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
