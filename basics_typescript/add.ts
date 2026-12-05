/*function add(a:number,b:number):number{
    return a+b
}
let result=add(10,20);
console.log(result);*/

class Addition{
    a:number;
    b:number;

    constructor(a:number,b:number){
        this.a=a;
        this.b=b;
    }
    getSum():number{
        return this.a+this.b;
    }
}

const add_obj= new Addition(10,20);
console.log(add_obj.getSum());
