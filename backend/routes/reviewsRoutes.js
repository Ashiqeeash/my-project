const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviewsController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, isAdmin, reviewsController.getAllReviews);
router.put('/:id/status', verifyToken, isAdmin, reviewsController.updateReviewStatus);
router.delete('/:id', verifyToken, isAdmin, reviewsController.deleteReview);

module.exports = router;
