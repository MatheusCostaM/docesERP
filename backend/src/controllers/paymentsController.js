const paymentsModel = require('../models/paymentsModel');
const sanitizeDados = require('../services/sanitize');

// CREATE
const createPayment = async (req, res) => {
    try {
        const data = sanitizeDados(req.body);

        // Valida campos obrigatórios
        if (!data.user_id || !data.client_id || !data.releases_id || !data.date || !data.value) {
            return res.status(400).json({ error: "Campos obrigatórios faltando." });
        }

        const result = await paymentsModel.createPayment(data);
        return res.status(201).json({
            message: "Pagamento criado com sucesso.",
            id: result.insertId
        });

    } catch (error) {
        console.error("Erro createPayment:", error);
        return res.status(500).json({ error: "Erro ao criar pagamento." });
    }
};


// GET ALL
const getAllPayments = async (req, res) => {
    try {
        const results = await paymentsModel.getAllPayments();
        return res.status(200).json(results);

    } catch (error) {
        console.error("Erro getAllPayments:", error);
        return res.status(500).json({ error: "Erro ao buscar pagamentos." });
    }
};


// GET BY USER ID
const getPaymentsByUserId = async (req, res) => {
    try {
        const user_id = req.params.user_id;

        if (!user_id) {
            return res.status(400).json({ error: "user_id é obrigatório." });
        }

        const results = await paymentsModel.getPaymentsByUserId(user_id);
        return res.status(200).json(results);

    } catch (error) {
        console.error("Erro getPaymentsByUserId:", error);
        return res.status(500).json({ error: "Erro ao buscar pagamentos do usuário." });
    }
};


// UPDATE
const updatePayment = async (req, res) => {
    try {
        const id = req.params.id;
        const data = sanitizeDados(req.body);

        if (!id) {
            return res.status(400).json({ error: "ID é obrigatório." });
        }

        // Checa se o registro existe
        const existing = await paymentsModel.getPaymentById(id);
        if (existing.length === 0) {
            return res.status(404).json({ error: "Pagamento não encontrado." });
        }

        await paymentsModel.updatePayment(id, data);

        return res.status(200).json({
            message: "Pagamento atualizado com sucesso."
        });

    } catch (error) {
        console.error("Erro updatePayment:", error);
        return res.status(500).json({ error: "Erro ao atualizar pagamento." });
    }
};


// DELETE
const deletePayment = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({ error: "ID é obrigatório." });
        }

        // Checa se existe
        const existing = await paymentsModel.getPaymentById(id);
        if (existing.length === 0) {
            return res.status(404).json({ error: "Pagamento não encontrado." });
        }

        await paymentsModel.deletePayment(id);

        return res.status(200).json({
            message: "Pagamento deletado com sucesso."
        });

    } catch (error) {
        console.error("Erro deletePayment:", error);
        return res.status(500).json({ error: "Erro ao deletar pagamento." });
    }
};


module.exports = {
    createPayment,
    getAllPayments,
    getPaymentsByUserId,
    updatePayment,
    deletePayment
};
