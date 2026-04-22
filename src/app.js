// =============================================
// src/app.js — Configuração do Express
// =============================================
// Aqui configuramos o servidor Express:
// - Middlewares (parsers, CORS, arquivos estáticos)
// - Rotas da API
// =============================================

const express = require('express');
const path = require('path');

const app = express();

// ---- Middlewares ----
// Permite receber JSON no body das requisições
app.use(express.json());

// Serve os arquivos estáticos do frontend (pasta /public)
app.use(express.static(path.join(__dirname, '..', 'public')));

// ---- Rotas da API ----
// Por enquanto deixamos um endpoint simples para testar
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: '🤖 Price Watch Bot está rodando!',
    timestamp: new Date().toISOString(),
  });
});

// TODO (Etapa 3): Adicionar rotas de produtos e alertas
// const productsRouter = require('./routes/products');
// app.use('/api/products', productsRouter);

module.exports = app;
