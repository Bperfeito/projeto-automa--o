require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const cron = require('node-cron');
const { runScraper } = require('./scraper');

// Pegamos o token do arquivo .env
const token = process.env.TELEGRAM_TOKEN

//Criamos o bot configuração para ouvir mensagens em tempo real
const bot = new TelegramBot(token, { polling: true});

console.log('🤖 Robô do Telegram inicializando e ouvindo mensagens...');

// Comando Mágico: Quando alguem mandar /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id; // Descobre quem mandou a mensagem
    console.log(chatId);

    // Responde direto para a pessoa
    bot.sendMessage(chatId, `Olá, ${msg.chat.first_name}! Eu sou o seu robô de preços. Meu cérebro acabou de ser ligado! 🧠⚡`);
});

// Esconde os erros chatos de conexão do Telegram
bot.on('polling_error', (error)=> {
    // Fazemos literalmente nada com o erro, so escondemos
});

// O cron usa uma linguagem de asteriscos '* * * * *' significa: rodar a cada 1 minuto.
cron.schedule('* * * * *', async () => {
    console.log('⏰ Alarme tocou! O cron vai mandar o robô verificar o preço...');

    // O telegram chama a nossa função lá do outro arquivo!
    const dados = await runScraper();

    if(dados){
        //  Substitua pelo número que voce me manda já já!
        const MEU_CHAT_ID = '1856789974';
        bot.sendMessage(MEU_CHAT_ID, `Alerta Automático! \nO livro ${dados.titulo} está custando $${dados.preco} agora.`);
    }
});
