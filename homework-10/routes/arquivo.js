'use strict';

const express = require('express');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Caminho absoluto para a pasta de arquivos (pasta 'public/files')
const FILES_DIR = path.join(__dirname, '../public/files');

// Rota que lista os arquivos usando a view Jade 'arquivos'
router.get('/', (req, res) => {
    let arquivos = [];

    try {
        // Lê os arquivos da pasta (somente .txt)
        arquivos = fs.readdirSync(FILES_DIR).filter(name => name.endsWith('.txt'));
    } catch (err) {
        console.error('Erro ao ler a pasta de arquivos:', err);
    }

    // Renderiza a view 'arquivos.jade' passando a lista
    res.render('arquivos', {
        title: 'Lista de Arquivos para Download',
        arquivos
    });
});

// Rota de download forçado do arquivo
router.get('/files/:file', (req, res, next) => {
    const nomeArquivo = req.params.file;
    const caminhoCompleto = path.join(FILES_DIR, nomeArquivo);

    res.download(caminhoCompleto, nomeArquivo, (err) => {
        if (!err) return; // sucesso

        if (err.code === 'ENOENT') {
            return res.status(404).render('error', {
                title: 'Erro',
                message: 'Arquivo não encontrado!'
            });
        }

        return next(err); // outro erro inesperado
    });
});

module.exports = router;
// 🔹 Arquivo de rotas para downloads de arquivos

