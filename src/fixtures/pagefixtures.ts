import {test as baseTest} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { CsvHelper } from '../utils/CsvHelper'
import { SearchResults } from '../pages/SearchResults'
import { ProductInfoPage } from '../pages/ProductInfoPage'
import { BasePage } from '../pages/BasePage'

//defind types for page fixtures
type pageFixtures = {
    basePage: BasePage
    loginPage : LoginPage,
    homePage : HomePage
    searchResults : SearchResults,
    testData : Record<string,string>[],
    productInfoPage : ProductInfoPage
}

//extend playwright base test:
export let test = baseTest.extend<pageFixtures>({

    basePage: async({page}, use)=>{
        let basePage = new BasePage(page)
        await use(basePage)
    },
    loginPage: async({page}, use)=>{
        let loginPage = new LoginPage(page)
        await use(loginPage)
    },
    homePage: async({page}, use)=>{
        let homePage = new HomePage(page)
        await use(homePage)
    },

    testData: async({},use)=>{
        let testData = CsvHelper.readCsv('src/data/loginData.csv')
        await use(testData)
    },

    searchResults: async({page},use)=>{
        let searchResults = new SearchResults(page)
        await use(searchResults)
    },
    productInfoPage: async({page},use)=>{
        let productInfoPage = new ProductInfoPage(page)
        await use(productInfoPage)
    }
})

export {expect} from '@playwright/test'