const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


async function runScraper() {
  console.log('🤖 Iniciando o robô de estudos...');
  let browser;
  
  try {
    browser = await puppeteer.launch({ 
        headless: false, 
        args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    }); 
    
    const page = await browser.newPage();
    
    // Nosso novo alvo de testes!
    const url = 'http://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html';
    console.log('🌐 Acessando o site...');
    await page.goto(url, { timeout: 60000 });
    
    console.log('🔍 Lendo os dados...');
    
    const dadosExtraidos = await page.evaluate(() => {
        // Pega o título (é uma tag h1)
        const titulo = document.querySelector('.product_main h1')?.innerText.trim() || 'Sem título';
        
        // Pega o preço
        const precoTexto = document.querySelector('.price_color')?.innerText || '0';
        
        // O preço vem como "£51.77", precisamos tirar o símbolo e transformar em número
        const precoNumero = parseFloat(precoTexto.replace('£', ''));
        
        return { titulo, preco: precoNumero };
    });
    
    console.log('\n================================');
    console.log('🎉 DADOS EXTRAÍDOS COM SUCESSO:');
    console.log('Produto:', dadosExtraidos.titulo);
    console.log('Preço: $', dadosExtraidos.preco);
    console.log('================================\n');

    // Salvando no Banco de Dados
    console.log('💾 Salvando no banco de dados...')

    //1. Procuramos se o profuto ja existe ou criamos um novo (upsert)
    const produtoSalvo = await prisma.product.upsert({
        where: { url: url},
        update: { name: dadosExtraidos.titulo}, // Atrualiza o nome se ja existir
        create: { url: url, name: dadosExtraidos.titulo} // Cria do zero se nao existir
    });

    //2. Adicionamos o registro do preco de hoje no historico
    await prisma.priceHistory.create({
        data: {
            price: dadosExtraidos.preco,
            productId: produtoSalvo.id
        }
    });

    console.log('✅ Histórico de preço salvo com sucesso!')
    return dadosExtraidos;
  } catch (erro) {
    console.error('❌ Eita, erro:', erro.message);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

module.exports = { runScraper };
