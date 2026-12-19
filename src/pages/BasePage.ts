import { Locator, Page } from "@playwright/test";

export class BasePage{

    protected readonly page: Page;

    //common locators across all pages: (lahat ng nasa lahat naman ng page ilagay dito) para di na isa isa. Example: homepage title, login title -> puro title edi dito na
    protected readonly logo: Locator;
    protected readonly searchBox: Locator;
    protected readonly searchIcon: Locator;
    protected readonly footerLinks: Locator;
    protected readonly currency: Locator;
    protected readonly cartButton: Locator;


    constructor(page: Page){
        this.page = page;
        this.logo = page.getByAltText('naveenopencart')
        this.searchBox = page.getByPlaceholder('Search')
        this.searchIcon = page.locator('div#search button')
        this.footerLinks = page.locator('footer a')
        this.currency = page.locator('#form-currency')
        this.cartButton = page.locator('div#cart button')
    }

    //common locators/functionalities/actions
        async isLogoVisible(): Promise<boolean>{
                return await this.logo.isVisible();
        }
        async isSearchBoxVisible(): Promise<boolean>{
                return await this.searchBox.isVisible();
        }
        async isCurrencyVisible(): Promise<boolean>{
                return await this.currency.isVisible();
        }
        async isCartButtonVisible(): Promise<boolean>{
                return await this.cartButton.isVisible();
        }
        async getPageFootersCount(): Promise<number>{
                return await this.footerLinks.count();
        }
        async getPageFooters(): Promise<string[]>{
                return await this.footerLinks.allInnerTexts();
        }
        async getPageTitle(): Promise<string>{
            return await this.page.title()
        }
        async waitFotPageLoad(){
            return await this.page.waitForLoadState('load')
        }
        async takeScreenshot(name: String){
            return await this.page.screenshot({
                    fullPage: true,
                    path: `reports/screenshot/${name}.png`
                })
        }

    }