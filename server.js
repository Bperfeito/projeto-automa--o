// =============================================
// server.js — Ponto de entrada da aplicação
// =============================================
// Este é o arquivo principal que inicia tudo:
// o servidor Express, o agendador de tarefas
// e a conexão com o banco de dados.
// =============================================

require('dotenv').config(); // Carrega as variáveis do .env

const app = require('./src/app');
const PORT = process.env.PORT || 3000;

// Inicia o servidor Express
app.listen(PORT, () => {
  console.log(`\n🚀 Price Watch Bot rodando em: http://localhost:${PORT}`);
  console.log(`📦 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⏰ Verificação de preços a cada ${process.env.CHECK_INTERVAL_MINUTES || 60} minutos\n`);
});
