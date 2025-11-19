const sanitizeDados = require('../services/sanitize');
const releasesModel = require('../models/releasesModel');
const releasesItemsModel = require('../models/releasesItemsModel');
const db = require('../config/dbConfig');

// CREATE (com items)
const createRelease = async (req, res) => {
    const data = sanitizeDados(req.body);

    if (!data || !data.items || !Array.isArray(data.items)) {
        return res.status(400).json({ error: 'Dados ou items inválidos.' });
    }

    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
        // 1) cria o release
        const releaseResult = await connection.query(
            `
                INSERT INTO releases (user_id, client_id, date, product_list)
                VALUES (?, ?, ?, ?)
            `,
            [
                data.user_id,
                data.client_id,
                data.date,
                JSON.stringify(data.items)
            ]
        );

        const releaseId = releaseResult[0].insertId;

        // 2) cria os items
        for (const item of data.items) {
            await connection.query(
                `
                    INSERT INTO releases_items (release_id, product_id, quantity, value)
                    VALUES (?, ?, ?, ?)
                `,
                [releaseId, item.product_id, item.quantity, item.value]
            );
        }

        await connection.commit();

        res.status(201).json({
            message: 'Release criado com sucesso!',
            id: releaseId
        });

    } catch (error) {
        await connection.rollback();
        console.error('Erro ao criar release:', error);
        res.status(500).json({ error: 'Erro ao criar release.' });
    } finally {
        connection.release();
    }
};


// UPDATE
const updateRelease = async (req, res) => {
    const id = Number(req.params.id);
    const data = sanitizeDados(req.body);

    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    try {
        const release = await releasesModel.getReleaseById(id);
        if (!release) return res.status(404).json({ error: 'Release não encontrado.' });

        await releasesModel.updateRelease(id, data);

        res.status(200).json({ message: 'Release atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar release:', error);
        res.status(500).json({ error: 'Erro interno ao atualizar release.' });
    }
};


// DELETE
const deleteRelease = async (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    try {
        const release = await releasesModel.getReleaseById(id);
        if (!release) return res.status(404).json({ error: 'Release não encontrado.' });

        await releasesItemsModel.deleteItemsByReleaseId(id);
        await releasesModel.deleteRelease(id);

        res.status(200).json({ message: 'Release apagado com sucesso!' });

    } catch (error) {
        console.error('Erro ao apagar release:', error);
        res.status(500).json({ error: 'Erro interno ao apagar release.' });
    }
};


module.exports = {
    createRelease,
    updateRelease,
    deleteRelease
};
