const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, '../public/clientes.json');

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let clientes = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    const index = clientes.findIndex(c => c.id === id);

    if (index !== -1) {
        clientes.splice(index, 1);
        fs.writeFileSync(jsonPath, JSON.stringify(clientes, null, 2));
        res.json({ mensagem: 'Cliente excluído com sucesso!' });
    } else {
        res.status(404).json({ mensagem: 'Cliente não existe na base de dados.' });
    }
});

module.exports = router;

//Para testar a exclusão de um cliente com o comando cURL no terminal:
//Certifique-se de substituir o número 5 pelo ID do cliente que deseja excluir.
//curl -X DELETE http://localhost:3000/cliente/5

