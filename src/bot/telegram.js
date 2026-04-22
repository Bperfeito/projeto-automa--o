// =============================================
// src/bot/telegram.js — Integração com Telegram
// =============================================
// Este módulo gerencia o envio de mensagens
// de alerta via bot do Telegram.
// =============================================

// TODO (Etapa 5): Implementar o bot do Telegram

/**
 * Envia uma mensagem de alerta de preço via Telegram
 * @param {object} data - Dados do alerta
 * @param {string} data.productName - Nome do produto
 * @param {number} data.currentPrice - Preço atual
 * @param {number} data.targetPrice - Preço alvo configurado
 * @param {string} data.url - Link do produto
 */
async function sendPriceAlert({ productName, currentPrice, targetPrice, url }) {
  // Será implementado na Etapa 5
  console.log(`[Telegram] Alerta: "${productName}" caiu para R$ ${currentPrice} (alvo: R$ ${targetPrice})`);
}

module.exports = { sendPriceAlert };
