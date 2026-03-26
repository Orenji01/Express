const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.get('/api/carsinfo', carController.getCars);
router.post('/api/carsinfo', carController.createCar);
router.get('/api/carsinfo/:id', carController.getCar);
router.put('/api/carsinfo', carController.updateCar);
router.delete('/api/carsinfo/:id', carController.deleteCar);

module.exports = router;
