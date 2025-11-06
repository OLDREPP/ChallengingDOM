import { browser } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'
import CheckBoxesPage from '../pageobjects/checkbox.page.js'



describe.skip('confirm checkboxes state', () => {

    it('confirm checkbox 1 unchecked', async () => {
     //navigate to checkboxes page 
     // the computer tells the automated test that it's awaiting it to open the Checkboxes page
     // the way that you navigate to a page is usually done using the command "await pageName.open()"
     await CheckBoxesPage.open()
     //confirm that checkbox 1 is unchecked
     // the computer tells the automated test that it's awaiting it to verify that the first checkbox (checkbox 1) is.not.toBeSelected
     await expect(CheckBoxesPage.chkbox1).not.toBeSelected()
     // the computer commands the automated test (await-ing) to click checkbox 2 in order to uncheck it
    //  await CheckBoxesPage.chkbox2.click()
     // the computer tells the automated test that it's awaiting it to verify that now the second checkbox (checkbox 2) is.not.toBeSelected
    //  await expect(CheckBoxesPage.chkbox2).not.toBeSelected()
    });

    it('click and confirm checkbox 2 unchecked', async () => {
     //navigate to checkboxes page 
     // the computer tells the automated test that it's awaiting it to open the Checkboxes page
     // the way that you navigate to a page is usually done using the command "await pageName.open()"
     //await CheckBoxesPage.open()
     //confirm that checkbox 1 is unchecked
     // the computer tells the automated test that it's awaiting it to verify that the first checkbox (checkbox 1) is.not.toBeSelected
     // the computer commands the automated test (await-ing) to click checkbox 2 in order to uncheck it
     await CheckBoxesPage.chkbox2.click()
     // the computer tells the automated test that it's awaiting it to verify that now the second checkbox (checkbox 2) is.not.toBeSelected
     await expect(CheckBoxesPage.chkbox2).not.toBeSelected()
    });
});



describe.skip('confirm keypresses webpage', () => {
    //navigate to the keypresses page
    //keypresses page takes the imput of they key you pressed and repeats the key that you entered back to you as an output
    


});

