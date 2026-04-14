const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, customerController.getAllCustomers);
router.get('/stats', verifyToken, isAdmin, customerController.getCustomerStats);
router.delete('/:id', verifyToken, isAdmin, customerController.deleteCustomer);

module.exports = router;
