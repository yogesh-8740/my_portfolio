// frontend/js/contact.js
// Handles client-side validation and submission of the contact form

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', handleSubmit);

    // Clear individual field errors as the user types
    form.querySelectorAll('input, textarea').forEach((field) => {
        field.addEventListener('input', () => clearFieldError(field));
    });
});

function clearFieldError(field) {
    const errorEl = document.getElementById(`${field.id}-error`);
    if (errorEl) {
        errorEl.style.display = 'none';
        errorEl.textContent = '';
    }
    field.style.borderColor = '';
}

function showFieldError(field, message) {
    const errorEl = document.getElementById(`${field.id}-error`);
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
    field.style.borderColor = 'var(--error-color)';
}

function validateForm(data, form) {
    let isValid = true;

    const nameField = form.querySelector('#name');
    const emailField = form.querySelector('#email');
    const subjectField = form.querySelector('#subject');
    const messageField = form.querySelector('#message');

    if (!data.name || data.name.trim().length < 2) {
        showFieldError(nameField, 'Name must be at least 2 characters');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError(emailField, 'Please enter a valid email address');
        isValid = false;
    }

    if (!data.subject || data.subject.trim().length < 3) {
        showFieldError(subjectField, 'Subject must be at least 3 characters');
        isValid = false;
    }

    if (!data.message || data.message.trim().length < 10) {
        showFieldError(messageField, 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const statusEl = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    const data = {
        name: form.name.value,
        email: form.email.value,
        subject: form.subject.value,
        message: form.message.value
    };

    statusEl.className = 'form-status';
    statusEl.textContent = '';

    if (!validateForm(data, form)) {
        return;
    }

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Failed to send message');
        }

        statusEl.className = 'form-status success';
        statusEl.textContent = result.message || 'Message sent successfully!';
        form.reset();
    } catch (error) {
        console.error('Error submitting contact form:', error);
        statusEl.className = 'form-status error';
        statusEl.textContent = error.message || 'Something went wrong. Please try again.';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}
