let in_str: string = "Swapna";
let rev:string="";

for(let i = in_str.length - 1; i >= 0; i--){
    rev=rev+in_str[i];
}

if(in_str==rev){
    console.log("Given string is palindrome");  
}
else{
    console.log("Given string is not palindrome");
}