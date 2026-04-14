const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, paymentController.getPayments);
router.put('/:id/status', verifyToken, isAdmin, paymentController.updatePaymentStatus);

module.exports = router;
