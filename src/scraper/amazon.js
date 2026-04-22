// =============================================
// src/scraper/amazon.js — Scraper da Amazon
// =============================================
// Este módulo é responsável por abrir a página
// de um produto na Amazon e extrair o preço atual.
// Usamos Puppeteer (browser headless) + plugin stealth
// para simular um usuário real e evitar bloqueios.
// =============================================

// TODO (Etapa 4): Implementar o scraper
// Por enquanto exportamos a função vazia como placeholder

/**
 * Busca os dados de preço de um produto na Amazon
 * @param {string} url - URL do produto na Amazon
 * @returns {Promise<{name: string, price: number|null}>}
 */
async function scrapeAmazonProduct(url) {
  // Será implementado na Etapa 4
  console.log(`[Scraper] Buscando preço para: ${url}`);
  return { name: 'Produto de Exemplo', price: null };
}

module.exports = { scrapeAmazonProduct };
