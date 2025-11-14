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

    const [result] = await db.query(query,values);
    return result;

}

//READ stock from user
const getStockByUserId = async (id) => {

    const query = `
    SELECT * FROM stock WHERE user_id = ?
    `;

    const [rows] = await db.query(query, [id]);
    return rows;
};

//UPDATE
const updateStockQuantity = async (quantity, id) => {

    const query = `
    UPDATE stock SET quantity = ? WHERE id = ?
    `;

    const [result] = await db.query(query, [quantity,id]);
    return result; 
}

//DELETE 
const deleteStock = async (id) => {

    const query = `
    DELETE FROM stock WHERE id = ?
    `;

    const [result] = await db.query(query,[id]);
    return result;
}

module.exports = {
    createStock,
    getStockByUserId,
    updateStockQuantity,
    deleteStock
}