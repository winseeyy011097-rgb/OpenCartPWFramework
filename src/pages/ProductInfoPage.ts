import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductInfoPage extends BasePage{
    //private locators
    private readonly header: Locator
    private readonly productImages: Locator
    private readonly productMetaData: Locator
    private readonly productPrice: Locator
    private map: Map<string,string|number>

    
    //const... of the class: initialize the locators
    constructor(page: Page){
        super(page);
        this.header = page.getByRole('heading', { level: 1 });
        this.productImages = page.locator('div#content li img')
        this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li')
        this.productPrice = page.locator('div#content ul.list-unstyled:nth-of-type(2) li')
        this.map = new Map<string,string|number>();
    
    }

    //public page actions(methods)
    async getProductHeader(): Promise<string>{
        return await this.header.innerText();
    }
    async getProductImageCount(): Promise<number>{
        //await this.page.waitForTimeout(4000)
        await this.productImages.first().waitFor({state: 'visible'})
        return await this.productImages.count()
    }
    /**
     * 
     * @returns this method is returning the actual product data: header, images, metadata, pricing data
     */
    async getProductInfo(): Promise<Map<string,string|number>>{
        this.map.set('ProductHeader', await this.getProductHeader())
        this.map.set('ProductImages', await this.getProductImageCount())
        await this.getProductMetaData()
        await this.getProductPrice();
        return this.map
    }

    // Brand: Apple
    // Product Code: Product 18
    // Reward Points: 800
    // Availability: Out Of Stock
    private async getProductMetaData(): Promise<void>{
        let metaData = await this.productMetaData.allInnerTexts()
        for(let data of metaData){
            let meta = data.split(':')
            let metaKey = meta[0].trim();
            let metaVal = meta[1].trim();
            this.map.set(metaKey,metaVal)
            
        }
    }

    // $2,000.00
    // Ex Tax: $2,000.00
    private async getProductPrice(): Promise<void>{
        let priceData = await this.productPrice.allInnerTexts()
        let productPrice = priceData[0].trim();
        let taxPrice = priceData[1].split(':')[1].trim();
        this.map.set('Product Price', productPrice)
        this.map.set('Tax Price', taxPrice)
    }
}