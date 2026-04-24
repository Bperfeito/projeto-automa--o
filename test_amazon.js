const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function run() {
    let browser;
    try {
        browser = await puppeteer.launch({ 
            headless: false, 
            args: ['--no-sandbox', '--disable-setuid-sandbox'] 
        }); 
        const page = await browser.newPage();
        
        await page.goto('http://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html', { waitUntil: 'domcontentloaded', timeout: 30000 });
        
        const title = await page.evaluate(() => document.querySelector('.product_main h1')?.innerText);
        const price = await page.evaluate(() => document.querySelector('.price_color')?.innerText);

        console.log("Title found:", title);
        console.log("Price found:", price);
    } catch(e) {
        console.error(e);
    } finally {
        if(browser) await browser.close();
    }
}
run();
