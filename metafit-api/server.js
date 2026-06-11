require('dotenv').config();
const express = require('express');
const path = require('path');

const routes = require('./src/routes');

const app = express();

// Middlewares
app.use(express.json());

// Servir o front end
app.use(express.static(path.join(__dirname, 'public')));

// Rotas da API
app.use('/api', routes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});