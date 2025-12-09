const { Builder, By} = require('selenium-webdriver');


async function formFill() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        //mine vormi lehele
        await driver.get ('https://www.w3schools.com/html/html_forms.asp');

        //delete cookies, acceptida ei saa
        await driver.executeScript(
            'document.querySelector(`#fast-cmp-root`).remove();'
        );

        //leia vormi valjendid ja siis pane info sisse
        let name = await driver.findElement(By.id('fname'));
        let last = await driver.findElement(By.id('lname'));
        
        name.clear();
        last.clear();
        await name.sendKeys("Aaron");
        await last.sendKeys("Malton");

        //submit
        let submitButton = await driver.findElement(By.css('input[type="submit"]'));
        await submitButton.click();
        await driver.sleep(2000); 
        // let final = await driver.findElement(By.css('.w3-container.w3-large.w3-border')); proovisin printida valja oma nime teiselt lehekuljelt, aga ei onnestunud
        console.log("Vorm on esitatud!");

    }

    finally{
        await driver.quit();
    }
}

formFill();