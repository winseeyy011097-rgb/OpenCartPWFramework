import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{
    static doLogin(csv_username: string, csv_password: string) {
        throw new Error('Method not implemented.');
    }
    static isInvalidLoginErrorDisplayer(): any {
        throw new Error('Method not implemented.');
    }

    //private locators
    private readonly emailId: Locator
    private readonly password: Locator
    private readonly loginBtn: Locator
    private readonly forgottenPasswordLink: Locator
    protected readonly logo: Locator
    private readonly loginErrorMessage: Locator
    //const... of the class: initialize the locators
    constructor(page: Page){
        super(page);
        this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.forgottenPasswordLink = page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.logo = page.getByAltText('naveenopencart');
        this.loginErrorMessage = page.locator('.alert.alert-danger.alert-dismissible')
    }

    //public page actions(methods)
    async goToLoginPage(): Promise<void>{
        await this.page.goto('opencart/index.php?route=account/login')
    }

    async getLoginPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isForgotPwdLinkExist(): Promise<boolean> {
        return await this.forgottenPasswordLink.isVisible()
    }
    
    async doLogin(username: string, password: string): Promise<void>{
        console.log(`App Credentials: ${username} : ${password}`);
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async isInvalidLoginErrorDisplayed(): Promise<boolean> {
        return await this.loginErrorMessage.isVisible()
    }


}