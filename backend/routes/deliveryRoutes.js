const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, deliveryController.getDeliveries);
router.put('/:id', verifyToken, isAdmin, deliveryController.updateDelivery);
router.delete('/:id', verifyToken, isAdmin, deliveryController.deleteDelivery);

module.exports = router;
