const db = require('../config/dbConfig');

//CREATE
const createStock = async (data) => {
    const query = `
        INSERT INTO stock(
            user_id, product_id, quantity
        ) VALUES (?,?,?)
    `;
    const values = [
        data.user_id,
        data.product_id,
        data.quantity
    ];
    const [result] = await db.query(query, values);
    return result;
};

// READ stock from user, já trazendo o produto completo
const getStockByUserId = async (userId) => {
    const query = `
        SELECT 
            s.id AS stock_id,
            s.quantity,
            p.id AS product_id,
            p.name,
            p.line,
            p.value,
            p.image
        FROM stock s
        JOIN products p ON s.product_id = p.id
        WHERE s.user_id = ?
    `;
    const [rows] = await db.query(query, [userId]);

    // Organiza cada stock para ter um objeto product dentro
    return rows.map(row => ({
        id: row.stock_id,
        quantity: row.quantity,
        product: {
            id: row.product_id,
            name: row.name,
            line: row.line,
            value: row.value,
            image: row.image
        }
    }));
};

// READ stock by id
const getStockById = async (id) => {
    const query = `
        SELECT 
            s.id AS stock_id,
            s.quantity,
            p.id AS product_id,
            p.name,
            p.line,
            p.value,
            p.image
        FROM stock s
        JOIN products p ON s.product_id = p.id
        WHERE s.id = ?
    `;
    const [rows] = await db.query(query, [id]);
    if (!rows[0]) return null;

    const row = rows[0];
    return {
        id: row.stock_id,
        quantity: row.quantity,
        product: {
            id: row.product_id,
            name: row.name,
            line: row.line,
            value: row.value,
            image: row.image
        }
    };
};

//UPDATE
const updateStockQuantity = async (quantity, id) => {
    const query = `
        UPDATE stock SET quantity = ? WHERE id = ?
    `;
    const [result] = await db.query(query, [quantity, id]);
    return result; 
};

//DELETE 
const deleteStock = async (id) => {
    const query = `
        DELETE FROM stock WHERE id = ?
    `;
    const [result] = await db.query(query,[id]);
    return result;
};

module.exports = {
    createStock,
    getStockByUserId,
    updateStockQuantity,
    deleteStock,
    getStockById
};
