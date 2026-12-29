import { Locator, Page } from "@playwright/test";

export class LoginPage{
    signInButton: Locator;
    userName:Locator;
    password:Locator;
    page: Page;
    
    constructor(page: Page){
        this.page=page;
        this.signInButton=page.locator("input#login");
        this.userName=page.locator("#userEmail");
        this.password=page.locator("#userPassword");
    }

    async goTo(){
    await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validLogin(username: string, password: string){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}
