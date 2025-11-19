const usersModel = require('../models/usersModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    try {
        let { phone, password } = req.body;

        if (!phone || !password) {
            return res.status(400).json({ error: "Telefone e senha são obrigatórios" });
        }

        // Limpa telefone (apenas números)
        phone = phone.replace(/\D/g, '');

        // Busca usuário pelo telefone
        const user = await usersModel.getUserByPhone(phone);

        if (!user) {
            return res.status(404).json({ error: "Usuário não encontrado" });
        }

        // Verifica senha
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: "Senha incorreta" });
        }

        // Gera token JWT
        const token = jwt.sign(
            { id: user.id, name: user.name, phone: user.phone },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES || '3h' }
        );

        return res.json({
            message: "Login realizado com sucesso!",
            user: { id: user.id, name: user.name, phone: user.phone },
            token
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao realizar login" });
    }
};

module.exports = { login };
