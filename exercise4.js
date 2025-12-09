const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');

async function multipleSearch() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open DuckDuckGo
        await driver.get('https://www.duckduckgo.com');

        // Type 'WebDriver' into the search box and press Enter
        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.ENTER);


        // Wait for the first search result to appear
        await driver.wait(until.elementsLocated(By.css("h2 a")), 5000);


        //get 3 titles
        let multiple = await driver.findElements(By.css('h2 a'));

        for (let i = 0; i < 3; i++) {
            let final = await multiple[i].getText();
            console.log(final);
        }

        //take screenshot
        let image = await driver.takeScreenshot();
        fs.writeFileSync('screenshot.png', image, 'base64');

        //save screenshot

        // fs.writeFileSync()
    } finally {
        // Close the browser
        await driver.quit();
    }
}

multipleSearch();
