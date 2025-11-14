const sanitizeDados = require('../services/sanitize');
const clientModel = require('../models/clientsModel');

//CREATE
const createClient = async (req, res) => {

    const data = req.body;
    data = sanitizeDados(data);

    if (!data|| Object.keys(data).length === 0) {
    return res.status(400).json({ error: 'Dados do cliente não fornecidos.' });
    }

    try {
        const result = clientModel.createClient(data);
      
        res.status(201).json({
        message: 'Cliente criado com sucesso!',
        id: result.insertId,
        });
    } catch (error) {
        console.error('Erro ao criar cliente:', error);
        res.status(500).json({ error: 'Erro interno ao criar cliente.' });
    }  
   
};

/*
//CREATE
const createClient = async (data) => {

    data = sanitizeDados(data);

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


//get all clients
router.get('/clients', clientsController.getAllClients);

//get client
router.get('/clients/:id', clientsController.getClientByUserId);


 
//update client
router.put('/clients/:id', clientsController.updateClient);

//delete client
router.delete('/client/:id', clientsController.deleteClient);