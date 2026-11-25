const express = require('express');
const c = require('../controllers/reviewController');
const validate = require('../middleware/validate');
const router = express.Router();
router.patch('/:id', validate('reviews'), c.updateReview);
router.delete('/:id', c.deleteReview);
module.exports = router;
