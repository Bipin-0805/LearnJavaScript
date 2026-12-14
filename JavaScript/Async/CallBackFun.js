function greet(callback){
    console.log(callback);
}

function sayHello(){
    console.log("H E L L O")
}

greet(sayHello());


/* 

Here the function "greet" is created as a callback function.
The function call the function which is passed to it.

i.e sayHello is passed in the greet function.

*/