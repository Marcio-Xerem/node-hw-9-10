const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, '../public/clientes.json');

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const data = fs.readFileSync(jsonPath, 'utf-8');
    const clientes = JSON.parse(data);
    const cliente = clientes.find(c => c.id === id);

    res.render('clienteDetalhe', {
        title: 'Detalhes do Cliente',
        cliente
    });
});

module.exports = router;