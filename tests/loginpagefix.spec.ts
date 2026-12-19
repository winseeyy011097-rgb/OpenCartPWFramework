import { test, expect } from '../src/fixtures/pagefixtures'
import { LoginPage } from '../src/pages/LoginPage';
import { CsvHelper } from '../src/utils/CsvHelper';
import { JsonHelper } from '../src/utils/JsonHelper';
// import { ExcelHelper } from '../src/utils/ExcelHelper';

test.beforeEach(async ({ loginPage })=>{
    await loginPage.goToLoginPage();
})

test('login page title test', async ({ loginPage })=>{
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log(`Login page title: ${pageTitle}`)
    expect(pageTitle).toBe('Account Login')
})

test('forgot password link exist test', async ({ loginPage })=>{
    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();
})

test('user is able to login to app test', async ({ loginPage , homePage })=>{
    await loginPage.doLogin(process.env.APP_USERNAME!,process.env.APP_PASSWORD!)
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
    expect(await homePage.getPageTitle()).toBe('My Account');
    //expect pending
})

//DataDrivenApproach(optin 1) : sequence mode - 1 test is running w/ test data one by one
test('login to app using wrong credentials with Data driven test', async ({ loginPage , testData })=>{
        for(let row of testData){
            await loginPage.doLogin(row.csv_username,row.csv_password)
            expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
        }
})

//DataDrivenApproach(optin 2-better) : no fixture
    let testData = CsvHelper.readCsv('src/data/loginData.csv');
        for(let row of testData){
            test(`CSV - invalid login test - ${row.csv_username} - ${row.csv_password}`, async ({loginPage})=>{
                await loginPage.doLogin(row.csv_username,row.csv_password)
                expect(await loginPage.isInvalidLoginErrorDisplayed())
            })
        };

    // // MS Excel should be licensed
    // // xlsx format
    // // maintenance
    // let loginTestData = ExcelHelper.readExcel('src/data/OpenCartTestData.xlsx', 'login'); //yung login = sheetname yan
    //     for(let row of loginTestData){
    //         test(`Excel - invalid login test - ${row.xcl_username} - ${row.xcl_password}`, async ({loginPage})=>{
    //             await loginPage.doLogin(row.csv_username,row.csv_password)
    //             expect(await loginPage.isInvalidLoginErrorDisplayer())
    //         })
    //     }

    let loginJSONData = JsonHelper.readJson('src/data/login.json');
        for(let row of loginJSONData){
            test(`JSON - invalid login test - ${row.json_username} - ${row.json_password}`, async ({loginPage})=>{
                await loginPage.doLogin(row.json_username,row.json_password)
                expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
            })
        }