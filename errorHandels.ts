

// throw example
function divide (a: number, b: number):number{
    if (b===0){
        throw new Error(" cannot be divide by zero")
    }
    return a/b
}

let d1= divide(10,8)
console.log(d1)


//json to JS object
function parsing(){
 // try block
 // 
    try{
    let result= JSON.parse("Hi Test");
    console.log(result)
}
// Multiple catch block not allowed
catch(error){
    console.log(error)
}
// finaly block always run execute 
//use case: closing the resource// resuorce can be anything like excell, DB ,Server
finally {
    console.log("db connection closed")
}

}

parsing();
console.log('Done');