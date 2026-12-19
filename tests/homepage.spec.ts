import { test, expect } from '@playwright/test'
import { LoginPage } from '../src/pages/LoginPage'
import { HomePage } from '../src/pages/HomePage'

let loginPage: LoginPage
let homePage: HomePage

test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page)
    await loginPage.goToLoginPage();
    await loginPage.doLogin('aldwin.sy@yahoo.com', '123qweASD')
    homePage = new HomePage(page)
})



test('home page title test', async ({})=>{
    const homeTitle = await homePage.getHomePageTitle();
    console.log(`Home page title: ${homeTitle}`)
    expect(homeTitle).toBe('My Account')
})
test('headers test', async ({})=>{
    const homePageHeaders = await homePage.getHomePageHeaders();
    console.log(homePageHeaders)
    expect.soft(homePageHeaders).toHaveLength(4);
    expect.soft(homePageHeaders).toEqual(['My Account', 'My Orders', 'My Affiliate Account', 'Newsletter'])
})
