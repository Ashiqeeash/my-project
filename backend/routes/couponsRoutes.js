const express = require('express');
const router = express.Router();
const couponsController = require('../controllers/couponsController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, couponsController.getAllCoupons);
router.post('/', verifyToken, isAdmin, couponsController.createCoupon);
router.put('/:id', verifyToken, isAdmin, couponsController.updateCoupon);
router.delete('/:id', verifyToken, isAdmin, couponsController.deleteCoupon);

module.exports = router;
