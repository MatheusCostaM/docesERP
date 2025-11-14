const db = require('../config/dbConfig');

//CREATE
const createClient = async (data) => {

    const query = `
    INSERT INTO clients (
        name, phone, user_id
    ) VALUES (?,?,?)
    `;

    const values = [
        data.name,
        data.phone,
        data.user_id
    ]

    const [result] = await db.query(query,values);
    return result;
}

//READ
const getClientByUserId = async (id) => {

    const query = `SELECT * FROM clients WHERE user_id = ?`;

    const [rows] = await db.query(query,[id]);
    return rows;
}

//READ all clients
const getAllClients = async () => {

    const query = `SELECT * FROM clients`;

    const [rows] = await db.query(query);
    return rows;
}

//UPDATE
const updateClient = async (data,id) => {

    const query = `UPDATE clients SET ? WHERE id = ?`;

    const values = [
        data.name,
        data.phone
    ]

    const [result] = await db.query(query, [values,id]);
    return result;
}

//DELETE
const deleteClient = async (id) => {

    const query = `DELETE FROM clients WHERE id = ?`;

    const [result] = await db.query(query,[id]);
    return result;
}

module.exports = {
    createClient,
    getAllClients,
    getClientByUserId,
    updateClient,
    deleteClient
};