//this optional parameter not available in JS but available in type script
//user need to use '?' sign 
//Note:
//example:

function printData (name:String, age?:number):void{
    console.log(name);
    console.log(age);
}
printData('Uday');
console.log('-----')
printData('Uday', 10);


function launchBrowser (browser: String, headless?: boolean):boolean{
    if(headless){
        console.log('run tcs in ', browser,' in ', headless);
        return true;
    }
        else{
            console.log('run tc in normal mode ', browser)
            return true;
        }
}
  let isLaunched=  launchBrowser('chrome',true);
    console.log(isLaunched)

    // function overloading:
    // design a proto-type :signature:


function combination(a:number, b:number):number;

function combination (a:any,b:any):any {}