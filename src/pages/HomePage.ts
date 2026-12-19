import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage{
    //private locators
    private readonly logoutLink: Locator
    private readonly headers: Locator
    private readonly username: Locator

    
    //const... of the class: initialize the locators
    constructor(page: Page){
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.headers = page.getByRole('heading', { level: 2 });
        this.username = page.getByRole('link',{name: 'username'})
    }

    //public page actions(methods)
    async isLogoutLinkExist(): Promise<boolean>{
        return await this.logoutLink.isVisible()
    }
    async getHomePageHeaders():Promise<string[]>{
        return await this.headers.allInnerTexts();
    }
    async doSearch(searchkey: string) : Promise<void>{
        await this.searchBox.fill(searchkey)
        await this.searchIcon.click();
    }
    
}