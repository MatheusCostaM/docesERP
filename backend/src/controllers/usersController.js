const sanitizeDados = require('../services/sanitize');
const usersModel = require('../models/usersModel');
const bcrypt = require('bcrypt');

// GET ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const users = await usersModel.getAllUsers();
        res.status(200).json(users);

    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ error: 'Erro interno ao buscar usuários.' });
    }
};


// GET USER BY ID
const getUserById = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        const [user] = await usersModel.getUserById(id);

        if (!user) {
            return res.status(404).json({ error: 'Usuário não encontrado.' });
        }

        res.status(200).json(user);

    } catch (error) {
        console.error('Erro ao buscar usuário:', error);
        res.status(500).json({ error: 'Erro interno ao buscar usuário.' });
    }
};


// CREATE USER
const createUser = async (req, res) => {
    let data = sanitizeDados(req.body);

    if (!data || !data.name || !data.phone || !data.password || !data.access) {
        return res.status(400).json({ error: 'Dados incompletos. name, phone, password e access são obrigatórios.' });
    }

    // Remove tudo que não for número do telefone
    const cleanedPhone = data.phone.replace(/\D/g, '');
    if (cleanedPhone.length !== 11) {
        return res.status(400).json({ error: 'Telefone incompleto. Deve conter 11 dígitos.' });
    }
    data.phone = cleanedPhone;

    try {
        const result = await usersModel.createUser(data);

        res.status(201).json({
            message: 'Usuário criado com sucesso!',
            id: result.insertId
        });

    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ error: 'Erro interno ao criar usuário.' });
    }
};

// UPDATE USER
const updateUser = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    let data = sanitizeDados(req.body);

    if (!data || (!data.name && !data.phone && !data.access)) {
        return res.status(400).json({ error: 'Dados insuficientes para atualizar. Informe name, phone ou access.' });
    }

    // Se telefone for enviado, limpar e validar
    if (data.phone) {
        const cleanedPhone = data.phone.replace(/\D/g, '');
        if (cleanedPhone.length !== 11) {
            return res.status(400).json({ error: 'Telefone incompleto. Deve conter 11 dígitos.' });
        }
        data.phone = cleanedPhone;
    }

    try {
        const [user] = await usersModel.getUserById(id);

        if (!user) {
            return res.status(404).json({ error: 'Usuário não encontrado.' });
        }

        await usersModel.updateUser(data, id);

        res.status(200).json({ message: 'Usuário atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ error: 'Erro interno ao atualizar usuário.' });
    }
};


// DELETE USER
const deleteUser = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido.' });
    }

    try {
        const [user] = await usersModel.getUserById(id);

        if (!user) {
            return res.status(404).json({ error: 'Usuário não encontrado.' });
        }

        await usersModel.deleteUser(id);

        res.status(200).json({ message: 'Usuário apagado com sucesso!' });

    } catch (error) {
        console.error('Erro ao apagar usuário:', error);
        res.status(500).json({ error: 'Erro interno ao apagar usuário.' });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
