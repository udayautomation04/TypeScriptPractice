//Interface: prototype for the objects and classes
// cannnot create theobject of interface
// only method declaration: no method body , no bussiness logic

// interface with objects: define the shape / blueprint of 

interface User {

    name: string;
    age: number;
    salary?: number; // salay is optional because of"?""
    readonly compName: string;// readonly is use for constant, no one can change company name

    // Can we have method is interface ??
    //yes user method can be create but without bussiness logic

    coding():void;
   
}

// u1 comes in stack memory, type iof u1 is user
// USER object comes in Heap memory,

let u1: User= {
    name: 'Gaurav',
    age: 30,
    compName:'IBM',
    salary: 12.33,
    coding(): void{
        console.log('${this.name} is coding');
    }
}

console.log(u1)