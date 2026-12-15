import {test,expect} from '@playwright/test'

test('negative usecase-login functionality -error message',async({ page })=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    //variable for locators 
    const userName= page.getByRole("textbox", {name:'username'});
    const signIn=page.locator("#signInBtn");
    const cardTitles= page.locator(".card-body a");

    await userName.fill('rahulshetty');//rahulshettyacademy
    await page.getByRole("textbox", {name:'password'}).fill('Learning@830$3mK2');
    await signIn.click();
    console.log(await page.locator("[style*='block']").innerText());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
    //important ---erasing textbox value
    await page.getByRole("textbox", {name:'username'}).fill("");
    await page.getByRole("textbox", {name:'username'}).pressSequentially("rahulshettyacademy",{delay:30});
    await page.locator("#signInBtn").click();

    //selecting first product, through parent to child traversing, 
    // we can also use getByText or getByRole(with link and name)
    //one of the below 2 line is a type of hack not mandatory(use wait also) as alltextcontent method(it wont wait(30s configured) for the element to visible) is not defined 
    // under assertion to wait until element is attached to DOM object where as textContent is defined

    console.log(await cardTitles.first().textContent());
    //console.log(await cardTitles.nth(1).textContent());//2nd product

    //All the product titles
    const allTitles=await cardTitles.allTextContents();
    console.log(allTitles);
});

test('UI Controls-drop down,radio button,checkbox,childwindow', async({ page })=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    //variable for locators 
    const userName= page.getByRole("textbox", {name:'username'});
    const signIn=page.locator("#signInBtn");

    await userName.fill('rahulshetty');//rahulshettyacademy
    await page.getByRole("textbox", {name:'password'}).fill('Learning@830$3mK2');
    
    console.log('Dropdown validation start')
    await page.locator("select.form-control").selectOption("consult");// Select by value
    // Get selected value
    const selectedValue = await page.locator("select.form-control").inputValue();
    console.log(selectedValue, 'value is selected');

    // Validate by value    
    const dd= page.locator("select.form-control");
    await expect(dd).toHaveValue("consult");
    console.log("Dropdown validation is successfull++++++++++++++++++++++++")
    
    //Radio button validation
    console.log("Radio button validation START here+++++++++++++++++++++");
    const RDcount=await page.locator(".radiotextsty").count();
    console.log("number of radio button:",RDcount);
    const labelText = await page.locator('span.radiotextsty').allTextContents();
    console.log("All Radio buttons label:",labelText);
    
    // verify admin radio button is selectced by default
    const Fchecked=await page.locator("span.radiotextsty").first().isChecked();
    
    const Schecked=await page.locator(".radiotextsty").last().check();
    await page.locator('#okayBtn').click();
    await expect( page.locator(".radiotextsty").last()).toBeChecked()
    console.log("admin is checked:",await page.locator(".radiotextsty").first().isChecked());
    console.log("user is checked:",await page.locator(".radiotextsty").last().isChecked());
    console.log("Radio button validation END here+++++++++++++++++++++");

    console.log("checkbox validation START here+++++++++++++++++++++");
    await page.locator("input#terms").check();//isChecked()
    await expect(page.locator("input#terms")).toBeChecked();
    expect(await page.locator("input#terms").uncheck());
    //whereever the action is performed await should be mentioned, in this its inside expect 
    expect(await page.locator('#terms').isChecked()).toBeFalsy();
    console.log("checkbox validation END+++++++++++++++++++++");

    console.log("Blinking text validation START+++++++++++++++++++++");
    const doclink = page.locator('[href*="documents-request"]');
    await expect(doclink).toHaveAttribute("class", "blinkingText");//allTextContents() fetches text
});

test('example-1:new page/tab open on click of document link', async({ page ,context})=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Wait for new tab and click the link
    //this is added belore click event happen , because once click is performed just then very quickly new page is loaded
    const newPagePromise = context.waitForEvent('page');
    //listen for any new page-a promise is returned 
    //-promises have 3 status , pending,rejected,fulfilled

    await page.getByRole('link', { name: /Free Access/ }).click();
    // Capture the newly opened tab
    const newPage = await newPagePromise;

    // Get new tab URL
    console.log('New tab URL:', newPage.url());

    // Verify new tab title
    await expect(newPage).toHaveTitle('RS Academy');
});

test("'example-2 :new page/tab open on click of document link & getback email domain to parent page",async({ page,context })=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName= page.getByRole("textbox", {name:'username'});
    const doc_link=page.locator("[href*='documents-request']");
    
    const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    doc_link.click(),
    ]
    );
    //console.log(await newPage.locator(".red").textContent());

    const newpageTxt=await newPage.locator(".red").textContent({timeout:10000});
    console.log(newpageTxt);
    const txt_arr =  newpageTxt.split("@");
    console.log(txt_arr);
    const txt_arr_domain=txt_arr[1].split(" ")
    console.log(txt_arr_domain[0]);

    //parent page operation
    await userName.fill(txt_arr_domain[0]);
}
);
