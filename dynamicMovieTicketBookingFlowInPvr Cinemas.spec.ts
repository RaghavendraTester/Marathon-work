

import{chromium,expect,test} from "@playwright/test"

test("Booking movie tickrt at PVR Cinema website",async ({page}) => {

   await page.goto("https://www.pvrcinemas.com/");

   await page.locator('//h6[text()="Chennai"]').click();
   // await page.locator('//h6[text()="Bengaluru"]').click();
   await page.locator('//span[text()="Cinema"]').click();

   await page.locator('//span[text()="Select Cinema"]').click();

   await page.locator('(//iframe)[4]/following-sibling::div/div//li[3]').click();

  // await page.locator('//span[text()="Select Date")').click();

   //select date 
   await page.locator('(//iframe)[4]/following-sibling::div//li[2]//span[contains(text(),"Tomorrow")]').click();

   // Select movie 
   await page.locator('(//iframe)[4]/following-sibling::div//li[4]//span').click();

   await page.waitForTimeout(3000);

   //  // Select time 
   await page.locator('(//iframe)[4]/following-sibling::div/div//li[3]//span[text()="Hindi"]').click();

   //(//iframe)[4]/following-sibling::div/div//li[3]//span[2]

   //   await page.waitForTimeout(3000);
   //  // button 
   await page.locator('//button[@aria-label="Submit"]').click();

   await page.locator('//button[text()="Accept"]').click();

   const titleOfThePage=await page.title();
   console.log(titleOfThePage);

// verification-01
   expect(titleOfThePage).toBe("PVR Cinemas")


   
   await page.locator('//span[@id="CL.CLUB|D:5"]').click();



// verification-02
   await expect(page.locator('//div[@class="seat-info"]')).toBeVisible()
   // const seatInfo=await page.locator('//div[@class="seat-info"]').textContent()
   // console.log(seatInfo);




// verification-03
await expect(page.locator('//h6[text()="242.61"]')).toBeVisible();


   await page.locator('//button[text()="Proceed"]').click();
   await page.waitForTimeout(3000);

   
    
})