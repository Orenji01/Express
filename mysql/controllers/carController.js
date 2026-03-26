const carService = require('./../services/carService');

exports.getCars = (async (req, res) => {
    try {
        const cars = await carService.getCars();
        res.json(cars);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.getCar = (async (req, res) => {
    const { id } = req.params;
    console.log('param' + id);

    try {
        const car = await carService.getCar(id);
        res.json(car);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.createCar = (async (req, res) => {
    const { bilModell, bilPris, bilDrivmedel } = req.body;

    try {
        await carService.createCar(bilModell, bilPris, bilDrivmedel);
        return res.status(201).json({
            success: true,
            error: '',
            message: 'Du har lagt till en ny bil!'
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
});

exports.updateCar = (async (req, res) => {
    const { bilModell, bilPris, bilDrivmedel, bilId } = req.body;

    if (!bilId) {
        return res.status(400).json({
            success: false,
            error: 'Du har inte skrivit in något ID för bilen du vill uppdatera!',
        });
    }

    try {
        await carService.updateCar(bilModell, bilPris, bilDrivmedel, bilId);
        return res.status(201).json({
            success: true,
            error: ''
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
});

exports.deleteCar = (async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            success: false,
            error: 'Du har inte skrivit in något ID för bilen du vill radera!',
        });
    }

    try {
        await carService.deleteCar(id);
        return res.status(201).json({
            success: true,
            error: '',
            message: 'Bilen är nu raderad!'
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
});

exports.getCarsAmount = (async (req, res) => {
    try {
        const cars = await carService.getCarsAmount();
        res.json(cars);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});
