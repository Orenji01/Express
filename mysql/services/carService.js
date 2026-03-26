const connectionMySQL = require('../connectionMySQL');

function getCars() {
    return new Promise((resolve, reject) => {
        let sql = 'SELECT * FROM bilar';
        connectionMySQL.query(sql, (err, rows) => {
            if (err)
                reject(err);
            else
                resolve(rows);
        });
    });
}

function getCar(id) {
    return new Promise((resolve, reject) => {
        let sql = 'SELECT * FROM bilar WHERE bilId = ?';
        connectionMySQL.query(sql, [id], (err, rows) => {
            if (err)
                reject(err);
            else
                resolve(rows);
        });
    });
}

function createCar(bilModell, bilPris, bilDrivmedel) {
    return new Promise((resolve, reject) => {
        let sql = 'INSERT INTO bilar (bilModell, bilPris, bilDrivmedel) VALUES (?,?,?)';
        let params = [bilModell, bilPris, bilDrivmedel];

        connectionMySQL.query(sql, params, (err) => {
            if (err)
                reject(err);
            else
                resolve();
        });
    });
}

function updateCar(bilModell, bilPris, bilDrivmedel, bilId) {
    return new Promise((resolve, reject) => {
        let sql = 'UPDATE bilar SET bilModell = ?, bilPris = ?, bilDrivmedel = ? WHERE bilId = ?';
        let params = [bilModell, bilPris, bilDrivmedel, bilId];

        connectionMySQL.query(sql, params, (err) => {
            if (err)
                reject(err);
            else
                resolve();
        });
    });
}

function deleteCar(id) {
    return new Promise((resolve, reject) => {
        let sql = 'DELETE FROM bilar WHERE bilId = ?';

        connectionMySQL.query(sql, [id], (err) => {
            if (err)
                reject(err);
            else
                resolve();
        });
    });
}

function getCarsAmount() {
    return new Promise((resolve, reject) => {
        let sql = 'SELECT COUNT(bilId) FROM bilar';
        connectionMySQL.query(sql, (err, rows) => {
            if (err)
                reject(err);
            else
                resolve(rows);
        });
    });
}

module.exports = {
    getCars,
    getCar,
    createCar,
    updateCar,
    deleteCar,
    getCarsAmount
};
