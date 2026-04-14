const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.post('/', orderController.placeOrder); // Public for guest checkout
router.get('/', verifyToken, isAdmin, orderController.getAllOrders);
router.get('/user/:userId', verifyToken, orderController.getUserOrders);
router.put('/:id/status', verifyToken, isAdmin, orderController.updateOrderStatus);
router.delete('/:id', verifyToken, isAdmin, orderController.deleteOrder);
router.get('/stats', verifyToken, isAdmin, orderController.getStats);

module.exports = router;
