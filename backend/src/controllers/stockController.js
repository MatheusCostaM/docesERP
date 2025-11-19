const sanitizeDados = require('../services/sanitize');
const stockModel = require('../models/stockModel');

// GET STOCK BY USER
const getStockByUserId = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        const stock = await stockModel.getStockByUserId(id);
        res.status(200).json(stock);

    } catch (error) {
        console.error('Erro ao buscar estoque:', error);
        res.status(500).json({ error: 'Erro interno ao buscar estoque.' });
    }
};


// UPDATE STOCK QUANTITY
const updateStock = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    let data = sanitizeDados(req.body);

    if (!data || !data.quantity) {
        return res.status(400).json({ error: 'Quantidade não fornecida.' });
    }

    try {
        const stock = await stockModel.getStockById(id);

        if (!stock) {
            return res.status(404).json({ error: 'Estoque não encontrado.' });
        }

        await stockModel.updateStockQuantity(data.quantity, id);

        res.status(200).json({ message: 'Estoque atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar estoque:', error);
        res.status(500).json({ error: 'Erro interno ao atualizar estoque.' });
    }
};


module.exports = {
    getStockByUserId,
    updateStock
};
