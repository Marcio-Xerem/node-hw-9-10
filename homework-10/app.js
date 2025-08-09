const express = require('express');
const path = require('path');
const logger = require('morgan');
const createError = require('http-errors');

// Importação das rotas
const indexRouter = require('./routes/index');
const arquivoRouter = require('./routes/arquivo');

const app = express();

// Configuração do Jade como view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

// Middlewares padrão
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Pasta pública para arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// 🔹 Rotas
app.use('/', indexRouter);
app.use('/arquivo', arquivoRouter);

// 🔹 Erro 404, caso nenhuma rota seja atendida 
app.use((req, res, next) => {
  next(createError(404, 'Página não encontrada'));
});

// 🔹 Tratamento de erros
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.render('error', {
    title: 'Erro',
    message: err.message
  });
});

module.exports = app;

// Inicia o servidor
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  });