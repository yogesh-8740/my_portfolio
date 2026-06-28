// backend/models/certificatesModel.js
const pool = require('../config/db');

const CertificatesModel = {
    async getAllCertificates() {
        const [rows] = await pool.query('SELECT * FROM certificates ORDER BY id ASC');
        return rows;
    }
};

module.exports = CertificatesModel;
