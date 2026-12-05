//let message: string="all is well";
//console.log(message);

async function asyncFun(): Promise<string> {
    return "Hello, TypeScript!";
}

console.log(asyncFun());

const result = asyncFun();

console.log(result);

result.then((value) => {
    console.log(value);
});