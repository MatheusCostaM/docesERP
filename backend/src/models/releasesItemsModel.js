const db = require('../config/dbConfig');

// CREATE ITEM
const createItem = async (data) => {
    const query = `
        INSERT INTO releases_items (
            release_id,
            product_id,
            quantity,
            value
        ) VALUES (?, ?, ?, ?)
    `;

    const values = [
        data.release_id,
        data.product_id,
        data.quantity,
        data.value
    ];

    const [result] = await db.query(query, values);
    return result;
};

// GET items by release_id
const getItemsByReleaseId = async (release_id) => {
    const [rows] = await db.query(
        `SELECT * FROM releases_items WHERE release_id = ?`,
        [release_id]
    );
    return rows;
};

// UPDATE item
const updateItem = async (id, data) => {
    const query = `
        UPDATE releases_items SET
            quantity = ?,
            value = ?
        WHERE id = ?
    `;

    const values = [
        data.quantity,
        data.value,
        id
    ];

    const [result] = await db.query(query, values);
    return result;
};

// DELETE ONE ITEM
const deleteItem = async (id) => {
    const [result] = await db.query(
        `DELETE FROM releases_items WHERE id = ?`,
        [id]
    );

    return result;
};

// DELETE ALL ITEMS BY RELEASE ID
const deleteItemsByReleaseId = async (release_id) => {
    const [result] = await db.query(
        `DELETE FROM releases_items WHERE release_id = ?`,
        [release_id]
    );

    return result;
};

module.exports = {
    createItem,
    getItemsByReleaseId,
    updateItem,
    deleteItem,
    deleteItemsByReleaseId
};
