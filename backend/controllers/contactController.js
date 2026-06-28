// backend/controllers/contactController.js
const ContactModel = require('../models/contactModel');

// Simple email format validator (no extra dependency needed)
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const submitContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // ---- Validation ----
        const errors = [];

        if (!name || name.trim().length < 2) {
            errors.push('Name must be at least 2 characters long');
        }
        if (!email || !isValidEmail(email)) {
            errors.push('A valid email address is required');
        }
        if (!subject || subject.trim().length < 3) {
            errors.push('Subject must be at least 3 characters long');
        }
        if (!message || message.trim().length < 10) {
            errors.push('Message must be at least 10 characters long');
        }

        if (errors.length > 0) {
            return res.status(400).json({ success: false, message: 'Validation failed', errors });
        }

        const insertId = await ContactModel.createMessage({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim()
        });

        res.status(201).json({
            success: true,
            message: 'Your message has been sent successfully!',
            data: { id: insertId }
        });
    } catch (error) {
        console.error('Error submitting contact form:', error.message);
        res.status(500).json({ success: false, message: 'Server error while submitting your message' });
    }
};

module.exports = { submitContact };
