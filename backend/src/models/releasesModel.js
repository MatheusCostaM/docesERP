const db = require('../config/dbConfig');

// CREATE
const createRelease = async (data) => {

    const query = `
        INSERT INTO releases (
            user_id,
            client_id,
            date,
            product_list
        ) VALUES (?, ?, ?, ?)
    `;

    const values = [
        data.user_id,
        data.client_id,
        data.date,
        data.product_list
    ];

    const [result] = await db.query(query, values);
    return result;
};

// READ by user_id
const getReleasesByUserId = async (user_id) => {

    const query = `
        SELECT * FROM releases
        WHERE user_id = ?
    `;

    const [rows] = await db.query(query, [user_id]);
    return rows;
};

// READ by client_id
const getReleasesByClientId = async (client_id) => {

    const query = `
        SELECT * FROM releases
        WHERE client_id = ?
    `;

    const [rows] = await db.query(query, [client_id]);
    return rows;
};

// UPDATE
const updateRelease = async (id, data) => {

    const query = `
        UPDATE releases SET
            client_id = ?,
            date = ?,
            product_list = ?
        WHERE id = ?
    `;

    const values = [
        data.client_id,
        data.date,
        data.product_list,
        id
    ];

    const [result] = await db.query(query, values);
    return result;
};

// DELETE
const deleteRelease = async (id) => {

    const query = `
        DELETE FROM releases
        WHERE id = ?
    `;

    const [result] = await db.query(query, [id]);
    return result;
};

module.exports = {
    createRelease,
    getReleasesByUserId,
    getReleasesByClientId,
    updateRelease,
    deleteRelease
};
