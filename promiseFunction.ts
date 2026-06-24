//Promise example in typescript

function getNumber() : Promise<number>{
    return Promise.resolve(100);
}

getNumber().then((res)=> console.log(res))




// better example Promise with Object

type userType= {name:String, age:number,address:string};// declare object key

function getUserData ():Promise<userType>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let user = {// user is object
                name:'Uday',
                age: 20,
                address: 'Indore'
            };
            resolve(user)
        },3000);
    })
}

//getUserData().then((myUser)=> console.log(myUser)); // to print



// Asynch example


async function getMyUserData() {
  let myUser=  await getUserData();
    console.log(myUser)
}
getMyUserData();


// PlayWright example:

function click (element:string): Promise<void>{
    console.log('click on ', element);
    // internally apply
    return Promise.resolve();
}

// generic Util/Function:

async function doClick(element: string){
await click(element);

}

doClick('forGotUserLink');