const express = require('express');
const router = express.Router();
const clientsController = require('../controllers/clientsController');
const paymentsController = require('../controllers/paymentsController');
const productsController = require('../controllers/productsController');
const releasesController = require('../controllers/releasesController');
const stockController = require('../controllers/stockController');
const usersController = require('../controllers/usersController');
const authMiddleware = require('../middlewares/authMiddleware');
const loginController = require('../controllers/loginController');


router.get('/health', (req,res) => {
    res.status(200).json({ status: 'OK', message: 'BACKEND ONLINE' });
});

router.post('/login', loginController.login);

//router.use(authMiddleware);

//USERS

//get all users
router.get('/users', usersController.getAllUsers);

//get user
router.get('/users/:id', usersController.getUserById);

//create user
router.post('/users', usersController.createUser);

//update user
router.put('/users/:id', usersController.updateUser);

//delete user
router.delete('/users/:id', usersController.deleteUser);

//CLIENTS

//get all clients
router.get('/clients', clientsController.getAllClients);

//get client
router.get('/clients/:id', clientsController.getClientByUserId);

//create client
router.post('/clients', clientsController.createClient);
 
//update client
router.put('/clients/:id', clientsController.updateClient);

//delete client
router.delete('/clients/:id', clientsController.deleteClient);

//PRODUCT

//get all products
router.get('/products', productsController.getAllProducts);

//get product
router.get('/products/:id', productsController.getProductById);

//create product
router.post('/products', productsController.createProduct);

//update product
router.put('/products/:id', productsController.updateProduct);

//delete product
router.delete('/products/:id', productsController.deleteProduct);

//STOCK

//get stock user
router.get('/stocks/:id', stockController.getStockByUserId);

//update stock
router.put('/stocks/:id', stockController.updateStock);

//RELEASES

//create releases
router.post('/releases', releasesController.createRelease);

//update releases
router.put('/releases/:id', releasesController.updateRelease);

//delete releases
router.delete('/releases/:id', releasesController.deleteRelease);

//PAYMENTS

//create payments
router.post('/payments', paymentsController.createPayment);

//update releases
router.put('/payments/:id', paymentsController.updatePayment);

//delete releases
router.delete('/payments/:id', paymentsController.deletePayment);


module.exports = router;