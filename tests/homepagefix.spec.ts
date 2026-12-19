import { test, expect } from '../src/fixtures/pagefixtures'

test.beforeEach(async ({ loginPage })=>{
    await loginPage.goToLoginPage();
    await loginPage.doLogin('aldwin.sy@yahoo.com', '123qweASD')
})

test('home page title test', async ({ homePage })=>{
    const homeTitle = await homePage.getPageTitle();
    console.log(`Home page title: ${homeTitle}`)
    expect(homeTitle).toBe('My Account')
})
test('logout link exist test', async ({ homePage })=>{
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})

test('headers test', async ({ homePage })=>{
    const homePageHeaders = await homePage.getHomePageHeaders();
    console.log(homePageHeaders)
    expect.soft(homePageHeaders).toHaveLength(4);
    expect.soft(homePageHeaders).toEqual(['My Account', 'My Orders', 'My Affiliate Account', 'Newsletter'])
})
