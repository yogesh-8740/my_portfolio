// backend/models/contactModel.js
const pool = require('../config/db');

const ContactModel = {
    async createMessage({ name, email, subject, message }) {
        const [result] = await pool.query(
            'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );
        return result.insertId;
    }
};

module.exports = ContactModel;
