const db = require('../config/dbConfig');

//CREATE
const createUser = async (data) => {

    const query = `
    INSERT INTO users (
    name, phone, password
    ) VALUES (?,?,?)
    `;

    const values = [
        data.name,
        data.phone,
        data.password
    ]

    const [result] = await db.query(query, values);
    return result;

}

//READ ALL
const getAllUsers = async () => {

    const query = `SELECT id, name, phone FROM users`;

    const [rows] = await db.query(query);
    return rows;
}

//READ BY ID
const getUserById = async (id) => {

    const query = `SELECT id, name, phone FROM users WHERE id = ?`;
    
    const [rows] = await db.query(query,[id]);
    return rows;
}

//UPDATE
const updateUser = async (data, id) => {

    const query = `UPDATE users SET ? WHERE id = ? `;

    const values = [
        data.name,
        data.phone
    ]

    const [result] = await db.query(query,[values,id]);
    return result;
}

//DELETE
const deleteUser = async (id) => {

    const query = `DELETE FROM users WHERE id = ?`;

    const [result] = await db.query(query,id);
    return result
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}