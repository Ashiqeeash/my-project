const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, invoiceController.getAllInvoices);
router.post('/', verifyToken, isAdmin, invoiceController.createInvoice);
router.get('/:id', verifyToken, isAdmin, invoiceController.getInvoiceById);
router.put('/:id', verifyToken, isAdmin, invoiceController.updateInvoiceStatus);
router.delete('/:id', verifyToken, isAdmin, invoiceController.deleteInvoice);

module.exports = router;
