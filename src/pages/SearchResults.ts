import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchResults extends BasePage{
    //private locators
    private readonly searchResult: Locator
    

    
    //const... of the class: initialize the locators
    constructor(page: Page){
        super(page);
        this.searchResult = page.locator('div.product-layout')
    }

    //public page actions(methods)
    async getProductSearchResultsCount(): Promise<number>{
        return await this.searchResult.count();
    }
    async selectProduct(productName: string): Promise<void>{
        await this.page.getByRole('link', {name: productName, exact: true}).first().click();
    }
    // async selectProduct(productName: string): Promise<void>{
    //     await this.page.getByRole('link', {name: productName, exact: true}).first().click();
    // }
    



    
}