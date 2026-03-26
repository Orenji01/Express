const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.get('/cars', carController.getCars);
router.get('/cars/:id', carController.getCar);
router.post('/cars', carController.createCar);
router.put('/cars', carController.updateCar);
router.delete('/cars/:id', carController.deleteCar);
router.get('/cars/stats/amount', carController.getCarsAmount)

module.exports = router;
