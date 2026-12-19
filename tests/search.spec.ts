import { test, expect } from '../src/fixtures/pagefixtures'
import { SearchResults } from '../src/pages/SearchResults';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({ loginPage })=>{
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.APP_USERNAME!,process.env.APP_PASSWORD!)

})

const productData = CsvHelper.readCsv('src/data/product.csv');
for(const row of productData){
test(`verify search result count - ${row.searchkey} - ${row.productname}`, async ({ homePage , searchResults })=>{
    await homePage.doSearch(row.searchkey);
    expect(await searchResults.getProductSearchResultsCount()).toBe(Number(row.resultcount))
})
}

for(const row of productData){
test(`landed on the product page - ${row.searchkey} - ${row.productname}`, async ({ homePage , searchResults , page })=>{
    await homePage.doSearch(row.searchkey);
    await searchResults.selectProduct(row.productname)
    expect(await page.title()).toBe(row.productname)

})
}