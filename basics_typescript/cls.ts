class person{
    name:string;
    salary:number;
    department:string;

    constructor(name:string, salary:number, department:string){
        this.name=name;
        this.salary=salary;
        this.department=department;
    }

    getSalary():number{
        return this.salary;
    }
}

const person1 = new person("john",50000,'IT');
console.log(person1.getSalary());