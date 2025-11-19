const db = require('../config/dbConfig');

// CREATE USER with stock
const createUser = async (data) => {
    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
        // Insere usuário com senha já encriptada do front
        const [userResult] = await connection.query(
            `INSERT INTO users (name, phone, password, access) VALUES (?, ?, ?, ?)`,
            [data.name, data.phone, data.password, data.access || 'operador']
        );
        const userId = userResult.insertId;

        // Pega todos os produtos
        const [products] = await connection.query(`SELECT id FROM products`);

        // Cria estoque para cada produto
        for (let product of products) {
            await connection.query(
                `INSERT INTO stock (user_id, product_id, quantity) VALUES (?, ?, 0)`,
                [userId, product.id]
            );
        }

        await connection.commit(); // Confirma transação

        return { insertId: userId }; // apenas retorna o ID

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};


// READ ALL
const getAllUsers = async () => {
    const [rows] = await db.query(`SELECT id, name, phone, access FROM users`);
    return rows;
};

// READ BY ID
const getUserById = async (id) => {
    const [rows] = await db.query(`SELECT id, name, phone FROM users WHERE id = ?`, [id]);
    return rows[0] || null;
};

// UPDATE
const updateUser = async (data, id) => {
    const [result] = await db.query(
        `UPDATE users SET name = ?, phone = ? WHERE id = ?`,
        [data.name, data.phone, id]
    );
    return result;
};

// DELETE
const deleteUser = async (id) => {
    const [result] = await db.query(`DELETE FROM users WHERE id = ?`, [id]);
    return result;
};


// READ BY PHONE
const getUserByPhone = async (phone) => {
    const [rows] = await db.query(
        `SELECT id, name, phone, password, access FROM users WHERE phone = ?`,
        [phone]
    );
    return rows[0] || null;

};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    getUserByPhone
};
