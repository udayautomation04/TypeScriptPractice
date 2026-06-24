//primitive data types:
// let varName:type=value
let num:number=104;
let userName:String='Uday';
let flag:Boolean=true;

console.log(num);
console.log(userName);
console.log(flag);


let user = null;
console.log(user);

let x: undefined= undefined;
console.log(x);


//big integer
let distance : bigint= 100n;
console.log(distance+ 10n);

let testValue:any;
testValue=1111;
testValue='asd';
//testValue=true;
console.log(testValue);
console.log(typeof testValue)


// new data type is unkown , very similar to any
let value: unknown='hello';
value=100 // latest value will be called
console.log(value)
console.log(typeof value)

console.log("----------")
//void: no return from the function
 // in typescript if function is not returing any thing then user needd to mention void
function test(): void{
    console.log('hello testing')
};

test();


function getMarks(stdName: string):void{
    console.log(stdName,100)
}
getMarks('kjsmkmsd');


// never funtion
// never: a value which will necer occur, will never happen..error
// function throwElementError(locator: string): never {
//     throw new Error(locator+"is not found error......");
// }
// throwElementError('lngBtn');
console.log("----------")
// union types:

let id: string|number|boolean

id='abcdefghij Union';
id=123456;
console.log(id);

console.log("----------")
//arrays:

let marks: number[]=[10,20,30,40];
console.log(marks);
console.log(marks.length);


//arrays second examp
let devices : string[]=['macbook pro', 'airtel sim', 'iphone 17'];
console.log(devices);

// one more way to declare array
let names: Array<string> =["abc","def","xyz"];
console.log(names);

let digits: Array<number> =[100,10,200,20,400];

// Arrays with union example
let nameswithDigit: Array<string|number> =["abc","def","xyz",100,10];
console.log(nameswithDigit)

console.log("----------")

//tuple example: fixed length array with specific types:
// this is type script feature notl available java script
let myuser:[string,number]=['hello',89.111111111];
console.log(myuser);


//example 2
let person:[string,string,number,boolean]=['uday','Bali', 12.33, true];
console.log(person);



///Object

let newUser: {name:string,salary:number,isActive: boolean,city:string}={
name:'uday',
salary:25,
isActive:true,
city:'Indore'
};


//custome type of object using type alias
// readOnly keyword behave like constant , so that no one can change it

type userType= { name:string,readonly salary:number,isActive: boolean,city:string};
let newUserCustomTypeExample: userType={
name:'udayCustom',
salary:25,
isActive:false,
city:'Indore Custom'
};

console.log(newUserCustomTypeExample)
newUserCustomTypeExample.name='balll';
console.log(newUserCustomTypeExample.name)



//// variable
type orderIdType= string|number;
let orderId:orderIdType=1234;
orderId='12345';

//200,200 Ok,400, 400Bad Request
type statusCodeType=string|number;
let statusCode: statusCodeType= 200 ;
statusCode="200 Ok";

console.log(statusCode);
