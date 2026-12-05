/*class Person {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  set name(newName: string) {
    if (newName.length > 0) {
      this._name = newName;
    }
  }
}

const person = new Person("Alen");

console.log(Person.name);// prints 'Person' --In JavaScript and TypeScript, 
                        //every class is also a function, and functions have a built-in name property.

person.name = "Ben";

console.log(person.name);*/
/*
//arrow functions

//const arrow_greet=(name:string):string=>`${name}`;
const arrow_greet=(name:string):string=> name;
console.log(arrow_greet("Alen"));
//or
const greetUser = (name: string): string => {
    return "Hello " + name;
};

console.log(greetUser("Rahul"));*/

//new
const result=(username:string):void=>{
    console.log(`Login successful for ${username}`);
}
result("Rahul");




function returnTestData<T>(data:T):T{
    return data;
}
let result1 =returnTestData("Playwright");
console.log(result1);

//generic function with array

function getTestUsers<T>(users: T[]): T[] {
    return users;
}

// Pass this array:
const usernames = ["Rahul", "Amit", "Priya"];

// Call your function and store the result.
const testUsers = getTestUsers(usernames);

// Print the result.
console.log(testUsers);


//namespace
namespace MathUtils {
    export function add(a: number, b: number): number {
        return a + b;
    }
    export function subtract(a: number, b: number): number {
        return a - b;
    }
}

console.log(MathUtils.add(5, 3));
console.log(MathUtils.subtract(5, 3));

