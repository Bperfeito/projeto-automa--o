# 🤖 Bot de Automação e Monitoramento de Preços

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Puppeteer](https://img.shields.io/badge/Puppeteer-40B5A4?style=for-the-badge&logo=puppeteer&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Telegram](https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)

Um sistema completo de web scraping e automação desenvolvido em Node.js. O projeto monitora periodicamente o preço de produtos em lojas virtuais, salva o histórico em um banco de dados local (SQLite) e envia alertas automáticos via Telegram caso haja alterações.

---

## 🎯 Funcionalidades

- **Web Scraping:** Extração autônoma de títulos e preços de produtos utilizando o navegador invisível `Puppeteer`.
- **Banco de Dados Relacional:** Estruturação e persistência de dados (produtos e histórico de preços) utilizando o ORM `Prisma`.
- **Agendamento de Tarefas:** Monitoramento constante e periódico controlado pela biblioteca `node-cron`.
- **Notificações no Telegram:** Alertas enviados em tempo real para o seu celular através da `Telegram Bot API`.

## 🛠️ Tecnologias Utilizadas

- [Node.js](https://nodejs.org/pt-br/)
- [Express.js](https://expressjs.com/) (Estrutura do Servidor)
- [Puppeteer](https://pptr.dev/) (Web Scraping & Automação Web)
- [Prisma ORM](https://www.prisma.io/) (Modelagem e Banco de Dados)
- [SQLite](https://www.sqlite.org/) (Banco de Dados Local)
- [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api) (Integração com Telegram)
- [node-cron](https://www.npmjs.com/package/node-cron) (Agendamento de Jobs)

## 🚀 Como Rodar o Projeto

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado na sua máquina e um Token de Bot gerado pelo **BotFather** no Telegram.

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/SEU_USUARIO/projeto-automacao.git
```

2. Entre na pasta do projeto:
```bash
cd projeto-automacao
```

3. Instale as dependências:
```bash
npm install
```

4. Configure o arquivo de variáveis de ambiente:
Crie um arquivo chamado `.env` na raiz do projeto e adicione suas informações:
```env
PORT=3000
DATABASE_URL="file:./dev.db"
TELEGRAM_TOKEN="SEU_TOKEN_DO_TELEGRAM_AQUI"
```

5. Inicialize as tabelas do Banco de Dados:
```bash
npx prisma db push
```

### Execução

Para iniciar o robô que monitora e envia mensagens via Telegram:
```bash
node src/services/telegram.js
```
*(Certifique-se de enviar a mensagem `/start` para o seu bot no Telegram para ativar a comunicação!)*

## 🧠 Lógica e Estrutura

- `src/services/scraper.js`: Contém o script autônomo do Puppeteer responsável por acessar a web, extrair os dados e salvá-los no SQLite utilizando o Prisma Client.
- `src/services/telegram.js`: Arquivo central da automação. Ele inicializa a comunicação com a API do Telegram, configura o cron-job para rodar o scraper a cada intervalo de tempo e cuida do envio dos alertas para o chat.

## 🤝 Contribuições
Contribuições são bem-vindas! Se você tiver ideias de novos sites para raspar, lógicas de alerta (ex: "avisar apenas quando cair X%") ou melhorias de código, sinta-se à vontade para abrir uma *Issue* ou enviar um *Pull Request*.

## 📝 Licença
Este projeto é de uso livre para fins educacionais. Sinta-se à vontade para clonar, modificar e aprender!
