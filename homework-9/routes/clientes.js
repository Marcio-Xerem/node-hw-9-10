const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, '../public/clientes.json');

router.get('/', (req, res, next) => {
    const data = fs.readFileSync(jsonPath, 'utf-8');
    const clientes = JSON.parse(data);
    res.render('clientes', {
        title: 'Lista de Clientes',
        clientes
    });
});

module.exports = router;
