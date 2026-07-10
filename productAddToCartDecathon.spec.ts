

import { chromium,expect,test } from "@playwright/test";
test("Decathon-Add to Cart Scenario",async({page})=>{

    await page.goto("https://www.decathlon.in/")

    //verification-01
    await expect(page.locator('//input[@type="search"]')).toBeEnabled();

    await page.locator('//input[@type="search"]').click();
    const ele=await page.locator('//input[@type="search"]').fill("Shoes");
    await page.locator('(//span[text()="Shoes"])[1]').click();
    await page.waitForTimeout(3000);
    const pageTitle=await page.title();
    //Page Title
    console.log(pageTitle)

    //verifcation-02
    await expect.soft(pageTitle).toBe("Decathlon Sports India");

    await page.locator('//span[text()="Gender"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//input[@data-test-id="filter-checkbox-gender_id_en-MEN"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//span[text()="Sport"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//input[@data-test-id="filter-checkbox-sport_pratice_en-Running"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//span[text()="Size"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//input[@data-test-id="filter-checkbox-indian_size-UK 10.5 - EU 45"]').click();
    await page.waitForTimeout(4000);
    await page.locator('(//div[@data-test-id="product-card:container"]/img)[1]').click();
    await page.waitForTimeout(2000)
    await page.locator('//span[@data-test-id="pdp-size-option-text-6"]').click();
    await page.waitForTimeout(2000)
    //setTimeout(()=>{debugger},4000);

    await page.locator('//span[text()="Add to cart"]').click();
    await page.waitForTimeout(3000)
    const text=await page.locator('//h3[text()="Product(s) added to cart"]').textContent();
    console.log(text);

    //verification-03
    expect(text).toBe("Product(s) added to cart");
   // await page.waitForTimeout(2000)
    await page.locator('//span[text()="Go to cart"]').click();
    
    
    //await page.waitForTimeout(2000)

    const totalprice=await page.locator('//div[@data-test-id="cart:cart-checkout-total-cart-value"]/p').textContent();
//const totalprice=await page.getByRole("paragraph",{name:""}).innerText();
    //Printing price value
    console.log(totalprice);
    
    
    
     
    







})