const db = require('../config/dbConfig');

// CREATE
const createPayment = async (data) => {

    const query = `
        INSERT INTO payments (
            user_id,
            client_id,
            releases_id,
            date,
            value
        ) VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        data.user_id,
        data.client_id,
        data.releases_id,
        data.date,
        data.value
    ];

    const [result] = await db.query(query, values);
    return result;
};

// READ - by user_id
const getPaymentsByUserId = async (user_id) => {

    const query = `
        SELECT * FROM payments
        WHERE user_id = ?
    `;

    const [rows] = await db.query(query, [user_id]);
    return rows;
};

// READ - by ID (necessário para atualizar/deletar)
const getPaymentById = async (id) => {

    const query = `
        SELECT * FROM payments
        WHERE id = ?
    `;

    const [rows] = await db.query(query, [id]);
    return rows[0] || null; // retorna 1 registro ou null
};

// READ - all
const getAllPayments = async () => {

    const query = `SELECT * FROM payments`;

    const [rows] = await db.query(query);
    return rows;
};

// UPDATE
const updatePayment = async (id, data) => {

    const query = `
        UPDATE payments SET
            client_id = ?,
            releases_id = ?,
            date = ?,
            value = ?
        WHERE id = ?
    `;

    const values = [
        data.client_id,
        data.releases_id,
        data.date,
        data.value,
        id
    ];

    const [result] = await db.query(query, values);
    return result;
};

// DELETE
const deletePayment = async (id) => {

    const query = `
        DELETE FROM payments
        WHERE id = ?
    `;

    const [result] = await db.query(query, [id]);
    return result;
};

module.exports = {
    createPayment,
    getPaymentsByUserId,
    getAllPayments,
    getPaymentById,
    updatePayment,
    deletePayment
};
