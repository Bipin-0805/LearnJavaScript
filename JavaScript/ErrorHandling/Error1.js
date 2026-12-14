let num_1 = 10;
let num_2 = 0;

let num_3=false;

let str = "Bipin"


/* 
1. Trying to access a variable that has not been declared:
       console.log(nonExistentVariable);
*/
try{
    console.log(undeclared);
}catch(error){

    console.error(error.message);
}
finally{
    console.error("This is a finally Block")
}