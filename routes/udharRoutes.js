const express = require('express');
const router = express.Router();
const udharController = require('../controllers/udharController');

router.post('/', udharController.createUdhar);

router.get('/', udharController.getAllUdhar);

router.put('/:id', udharController.markAsPaid);

router.get('/dashboard', udharController.getDashboard);

module.exports = router;
