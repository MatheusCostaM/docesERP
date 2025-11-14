const db = require('../config/dbConfig');

// CREATE
const createProduct = async (data) => {
    const query = `
        INSERT INTO products 
        (product_value, product_name, product_line, product_img) 
        VALUES (?, ?, ?, ?)
    `;

    const values = [
        data.value,
        data.name,
        data.line,
        data.image
    ];

    const [result] = await db.query(query, values);
    return result;
};

// READ ALL
const getAllProducts = async () => {
    const [rows] = await db.query(`SELECT * FROM products`);
    return rows;
};

// READ BY ID
const getProductById = async (id) => {
    const [rows] = await db.query(
        `SELECT * FROM products WHERE id = ?`,
        [id]
    );
    return rows[0] || null;
};

// UPDATE
const updateProduct = async (id, data) => {
    const query = `
        UPDATE products SET 
            product_value = ?,
            product_name = ?,
            product_line = ?,
            product_img = ?
        WHERE id = ?
    `;

    const values = [
        data.value,
        data.name,
        data.line,
        data.image,
        id
    ];

    const [result] = await db.query(query, values);
    return result;
};

// DELETE
const deleteProduct = async (id) => {
    const [result] = await db.query(
        `DELETE FROM products WHERE id = ?`,
        [id]
    );
    return result;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
