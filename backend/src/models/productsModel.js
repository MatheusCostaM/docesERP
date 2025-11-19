const db = require('../config/dbConfig');

// CREATE PRODUCT com estoque para todos os usuários
const createProduct = async (data) => {
    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
        // Insere produto
        const [productResult] = await connection.query(
            `INSERT INTO products (value, name, line, image) VALUES (?, ?, ?, ?)`,
            [data.value, data.name, data.line, data.image]
        );
        const productId = productResult.insertId;

        // Pega todos os usuários
        const [users] = await connection.query(`SELECT id FROM users`);

        // Cria estoque para cada usuário
        for (let user of users) {
            await connection.query(
                `INSERT INTO stock (user_id, product_id, quantity) VALUES (?, ?, 0)`,
                [user.id, productId]
            );
        }

        await connection.commit(); // Confirma transação
        return { insertId: productId }; // compatível com controller

    } catch (error) {
        await connection.rollback(); // desfaz tudo se falhar
        throw error;
    } finally {
        connection.release(); // libera conexão
    }
};

// READ ALL
const getAllProducts = async () => {
    const [rows] = await db.query(`SELECT * FROM products`);
    return rows;
};

// READ BY ID
const getProductById = async (id) => {
    const [rows] = await db.query(`SELECT * FROM products WHERE id = ?`, [id]);
    return rows[0] || null;
};

// UPDATE
const updateProduct = async (id, data) => {
    const [result] = await db.query(
        `UPDATE products SET product_value = ?, product_name = ?, product_line = ?, product_img = ? WHERE id = ?`,
        [data.value, data.name, data.line, data.image, id]
    );
    return result;
};

// DELETE
const deleteProduct = async (id) => {
    const [result] = await db.query(`DELETE FROM products WHERE id = ?`, [id]);
    return result;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
