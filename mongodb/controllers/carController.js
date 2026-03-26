const CarModel = require("../models/carModel");

exports.getCars = (async (req, res) => {
    try {
        const allCars = await CarModel.find();
        return res.status(200).json(allCars);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.createCar = (async (req, res) => {
    const { model, horsepower, weight, price, id } = req.body;

    try {
        const newCar = new CarModel({
            model: model,
            horsepower: horsepower,
            weight: weight,
            price: price,
            id: id
        });
        const insertedCar = await newCar.save();
        return res.status(201).json(insertedCar);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.getCar = (async (req, res) => {
    const { id } = req.params;
    try {
        const car = await CarModel.find({ id: id });
        return res.status(200).json(car);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.updateCar = (async (req, res) => {
    const { model, horsepower, weight, price, id } = req.body;

    try {
        await CarModel.updateOne({ id: id }, {
            model: model,
            horsepower: horsepower,
            weight: weight,
            price: price,
            id: id
        });
        const updatedCar = await CarModel.find({ id: id });
        return res.status(200).json(updatedCar);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

exports.deleteCar = (async (req, res) => {
    const { id } = req.params;
    try {
        const deletedCar = await CarModel.deleteOne({ id: id });
        return res.status(200).json(deletedCar)
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});
