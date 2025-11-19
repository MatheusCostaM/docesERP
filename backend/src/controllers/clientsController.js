const sanitizeDados = require('../services/sanitize');
const clientModel = require('../models/clientsModel');

// CREATE NEW CLIENT
const createClient = async (req, res) => {
    let data = sanitizeDados(req.body);

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'Dados do cliente não fornecidos.' });
    }

    try {
        const result = await clientModel.createClient(data);

        return res.status(201).json({
            message: 'Cliente criado com sucesso!',
            id: result.insertId,
        });
    } catch (error) {
        console.error('Erro ao criar cliente:', error);
        return res.status(500).json({ error: 'Erro interno ao criar cliente.' });
    }
};

// READ ALL CLIENTS
const getAllClients = async (req, res) => {
    try {
        const clients = await clientModel.getAllClients();
        return res.status(200).json(clients);
    } catch (error) {
        console.error('Erro ao buscar clientes', error);
        return res.status(500).json({
            error: 'Erro interno ao buscar clientes'
        });
    }
};

// READ BY USER ID
const getClientByUserId = async (req, res) => {

    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({
            error: 'ID inválido.'
        });
    }

    try {
        const client = await clientModel.getClientByUserId(id);
        return res.status(200).json(client);

    } catch (error) {
        console.error('Erro ao buscar cliente', error);
        return res.status(500).json({
            error: 'Erro interno ao buscar cliente'
        });
    }
};

// UPDATE
const updateClient = async (req, res) => {
    let data = sanitizeDados(req.body);
    const id = req.params.id;

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'Dados do cliente não fornecidos.' });
    }

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        await clientModel.updateClient(data, id);
        return res.status(200).json({ message: 'Cliente atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar cliente.', error);
        return res.status(500).json({
            error: 'Erro interno ao atualizar cliente.'
        });
    }
};

// DELETE
const deleteClient = async (req, res) => {

    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        await clientModel.deleteClient(id);
        return res.status(200).json({ message: 'Cliente apagado com sucesso' });

    } catch (error) {
        console.error('Erro ao apagar cliente.', error);
        return res.status(500).json({
            error: 'Erro interno ao apagar cliente.'
        });
    }

};

module.exports = {
    createClient,
    getAllClients,
    getClientByUserId,
    updateClient,
    deleteClient
};
