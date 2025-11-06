import { browser } from '@wdio/globals'
import ChallengingDom from '../pageobjects/challengingDom.page.js'
import ChallengingDomPage from '../pageobjects/challengingDom.page.js';

describe('chalengingDOMS page and selectors', () => {
    it('checking elemental selenium link at bottom of page', async() => {
        //navigate to the ChallagingDOM Page
        await ChallengingDom.open();
        await browser.maximizeWindow();
        await (ChallengingDomPage.linktext).toExist();
        //Check to see if the 'Elemental Selenium' is at the bottom of the page
        await (ChallengingDomPage.linktext).tohavetext("ELemental Selenium");
        //verify to see if the link works as well as verify the text inside of the link text
    });

    it('Confirm link exists using WDIO partial link selector strategy', async() => {
        //navigate to ChaDOM page. we are calling the open functions we created in ChaDOM.page.js

        //confirm that link exists\
        await expect(ChallengeDomPage.part.link).toHaveText()
        //You can check on part of the text inside the selector. This way you don't have to be exact. Case sensitive. but there are options 
        // to make not case sensitive
        await expect(ChallengeDomPage.partLink).toHaveText(
            expect.stringContaining("Elemental")
        )
    });

    it.skip('Confirm table has Aperirian0 text exists using xPath selector Strategy', async() => {
        //confirm that link exists
        await expect(ChallengeDomPage.appeOCell).toExist();
        //check text inside the element matches what we are looking for: Aperirian0
        //https://webdriver.io/docs.api/expect-webdriverio#tohavetext
        await expect(ChallengeDomPage.appeOCell).toHaveText("Apeirian0")
    });
});

// You can skip a suite (describe) or individual test (it) by adding .skip ti describe or it
// e.g. describe.skip or it.skip
// https://mochajs.org/#:~:text%23-,INCLUSIVE%20TESTS,-This%20feature%20is

// You can also run just certain tests by using only
// e.g. describe.only or it.only 
//https://mochajs.org/#:~:text=%23-,EXCLUSIVE%20TESTS,-WARNING%3A%20Exclusive%20tests


