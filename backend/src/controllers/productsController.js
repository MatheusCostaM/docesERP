const sanitizeDados = require('../services/sanitize');
const productsModel = require('../models/productsModel');

// CREATE PRODUCT
const createProduct = async (req, res) => {
    let data = sanitizeDados(req.body);

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'Dados do produto não fornecidos.' });
    }

    try {
        const result = await productsModel.createProduct(data);

        return res.status(201).json({
            message: 'Produto criado com sucesso!',
            id: result.insertId
        });

    } catch (error) {
        console.error('Erro ao criar produto:', error);
        return res.status(500).json({ error: 'Erro interno ao criar produto.' });
    }
};

// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
    try {
        const products = await productsModel.getAllProducts();
        return res.status(200).json(products);

    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        return res.status(500).json({ error: 'Erro interno ao buscar produtos.' });
    }
};

// GET PRODUCT BY ID
const getProductById = async (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        const product = await productsModel.getProductById(id);

        if (!product) {
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }

        return res.status(200).json(product);

    } catch (error) {
        console.error('Erro ao buscar produto:', error);
        return res.status(500).json({ error: 'Erro interno ao buscar produto.' });
    }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    let data = sanitizeDados(req.body);
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'Dados do produto não fornecidos.' });
    }

    try {
        await productsModel.updateProduct(id, data);
        return res.status(200).json({ message: 'Produto atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
        return res.status(500).json({ error: 'Erro interno ao atualizar produto.' });
    }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        await productsModel.deleteProduct(id);
        return res.status(200).json({ message: 'Produto apagado com sucesso!' });

    } catch (error) {
        console.error('Erro ao apagar produto:', error);
        return res.status(500).json({ error: 'Erro interno ao apagar produto.' });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
