const { Builder, By} = require('selenium-webdriver');

async function titleSearch() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        //navigate to wikipedia
        await driver.get('https://en.wikipedia.org/wiki/Selenium_%28software%29');

        //find main title
        // let title = await driver.findElement(By.className('mw-page-title-main')); minu esimene variant 
        let title = await driver.getTitle(); // teine, ylesande vihjete jargi
        console.log(title);

    }

    finally{
        await driver.quit();
    }
}

titleSearch();