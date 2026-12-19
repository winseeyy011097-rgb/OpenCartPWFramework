import { test, expect } from '../src/fixtures/pagefixtures'
import { SearchResults } from '../src/pages/SearchResults';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({ loginPage })=>{
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.APP_USERNAME!,process.env.APP_PASSWORD!)

})
test('verify the product data', async ({ homePage , searchResults , productInfoPage})=>{
    await homePage.doSearch('macbook')
    await searchResults.selectProduct('MacBook Pro');
    let imgCount = await productInfoPage.getProductImageCount();
    console.log(`total images: ${imgCount}`)
    expect(imgCount).toBe(4);


})

test('company logo existing on the product page', async ({ basePage })=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();



})


test('information/data', async ({ homePage , searchResults , productInfoPage})=>{
    await homePage.doSearch('macbook')
    await searchResults.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log('Product Details:', actualProductInfoMap)
    expect.soft(actualProductInfoMap.get('ProductHeader')).toBe('MacBook Pro')
    expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple')
    expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18')
    expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800')
    expect.soft(actualProductInfoMap.get('Product Price')).toBe('$2,000.00')
    expect.soft(actualProductInfoMap.get('Tax Price')).toBe('$2,000.00')
})