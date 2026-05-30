const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const chromeDriver = require('chromedriver');

describe('Pruebas Selenium - Login', () => {
    let driver;

    beforeAll(async () => {
        const service = new chrome.ServiceBuilder(chromeDriver.path);
        const options = new chrome.Options();
        options.addArguments('--headless=new');
        options.addArguments('--disable-gpu');
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .setChromeService(service)
            .build();
    }, 60000);

    afterAll(async () => {
        if (driver) {
            await driver.quit();
        }
    });

    test('Debe cargar el formulario de login', async () => {
        await driver.get('http://localhost:3000/login');
        await driver.wait(until.elementLocated(By.id('username')), 5000);

        const usernameInput = await driver.findElement(By.id('username'));
        const passwordInput = await driver.findElement(By.id('password'));
        const submitButton = await driver.findElement(By.css('button[type="submit"]'));

        expect(usernameInput).toBeDefined();
        expect(passwordInput).toBeDefined();
        expect(submitButton).toBeDefined();
    }, 20000);

    test('Debe mostrar error con credenciales inválidas', async () => {
        await driver.get('http://localhost:3000/login');

        await driver.findElement(By.id('username')).sendKeys('usuario_invalido');
        await driver.findElement(By.id('password')).sendKeys('password_invalido');
        await driver.findElement(By.css('button[type="submit"]')).click();

        await driver.wait(until.elementLocated(By.css('.error')), 5000);
        const errorText = await driver.findElement(By.css('.error')).getText();

        expect(errorText).toContain('Usuario no encontrado');
    }, 20000);
});
