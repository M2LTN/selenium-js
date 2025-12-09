const { Builder, By} = require('selenium-webdriver');
const fs = require('fs');


async function titleSearch() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        //navigate to demoblaze
        await driver.get('https://www.demoblaze.com/');

        //click on laptops
        await driver.findElement(By.linkText('Laptops')).click();
        
        await driver.sleep(2000);




        //find 5 items
        let laptops = await driver.findElements(By.className("hrefch"));

        for (let i = 0; i < 5; i++) {
            let final = await laptops[i].getText();
            console.log(final)
        }
        
        //take screenshot
        let image = await driver.takeScreenshot();
        fs.writeFileSync('screenshot2.png', image, 'base64');
        

    }

    finally{
        await driver.quit();
    }
}

titleSearch();