import ExcelJS from 'exceljs';
import { test,expect } from '@playwright/test';

async function writeExcelTest(searchText: string, replaceText: string, change: { rowChange: number; colChange: number }, filepath: string){
//global variable to get rownumber and colnumber for write purpose
const workbook=new ExcelJS.Workbook();
await workbook.xlsx.readFile(filepath);
//we can avoid wrapping  logic in async function and using await ,through .then(function()={wrap logic here}) 
const worksheet=workbook.getWorksheet('Sheet1');
if (!worksheet) {
        console.log('Sheet1 not found');
        return;
    }
const output=await readexcel(worksheet,searchText);
const cell= worksheet.getCell(output.row,output.col+change.colChange);
cell.value=replaceText;
await workbook.xlsx.writeFile(filepath); 
}

async function readexcel(worksheet: ExcelJS.Worksheet, searchText: string){
    let output= { row: 1, col: 1};
    worksheet.eachRow( (row,rowNumber)=>{
    row.eachCell( (cell, colNumber)=>{
        //console.log(cell.value);
        if(cell.value===searchText)
        {
            console.log('rowNumber:',output.row=rowNumber);
            console.log('colNumber:',output.col=colNumber);
        }

    })
})
return output;
}

test("upload download excel validation", async ({ page })=>{
    let searchText:string='Mango';
    let searchTextValue:string='990';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    
    const downloadPromise=  page.waitForEvent("download");
    
    await page.getByRole("button",{name:'Download'}).click();

    const download = await downloadPromise;
    const filePath = "C:/Users/jsapn/Downloads/download.xlsx";
    await download.saveAs(filePath);

    await writeExcelTest(searchText,searchTextValue,{rowChange:0,colChange:2},filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles("C:/Users/jsapn/Downloads/download.xlsx");
    const searchRow=page.getByRole('row').filter({hasText:searchText});
    await expect(searchRow.locator('#cell-4-undefined')).toContainText(searchTextValue);
    //attribute type should be file for setInputFiles usage
}
)