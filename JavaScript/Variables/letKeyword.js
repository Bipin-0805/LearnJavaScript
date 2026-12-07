/*
1. Variabels declared with let keyword can be redeclared but cannot be reassigned.
2. This variables are block-scoped. i.e that cannot be accessed outside the block {...}
3. 

*/


let username = `bipin.sharma`;
console.log(`username outside scope and after declaring is ${username}`);

function myFunction(){
    console.log("inside function block : "+ username);
    username = "pawan";
    console.log("inside function block after redeclaring : "+username);
    

}

myFunction();

if(true){
    console.log(username)
}

// ==================================================================================================================================== //

function demo(){
    let password = "bipin1993"
}
console.log(password);

/* 
This shows ReferenceError : password is not defined  => It shows this error because we are trying to access this variable outside the block since it's been declared with the let keyword. 
*/
 
// ==================================================================================================================================== //
