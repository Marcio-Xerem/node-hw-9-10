var express = require('express');
var router = express.Router();

router.get('/', function (req, res, next) {
  res.render('index', {
    title: 'NodeJS - Homework 10',
    foto: 'images/download_image.png',
    legenda: 'Imagem gerada por IA com o Perplexity AI'
  });
});

module.exports = router;
