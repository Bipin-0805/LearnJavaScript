let fruits = ["Apple", "Mango", "Banana", "Pineapple", "Guvava", "Pomogranet", "Kiwi", "Lichi", "Strawberry", "CustardApple", "Chikoo", "DragonFruit", "WaterMelon", "MuskMelon", "Papaya", "Orange", "Grapes", "Cherry","Peach","Apricot","Avocado","BlackBerry","BlueBerry","Orange"]


let verify = fruits.includes("Orange",);
// console.log(verify); 

// console.log(fruits.indexOf("Orange",fruits.indexOf("Orange")+1));
// console.log(fruits.length);


let arr = ["xyz"];

// 1. push
arr.push("End");
console.log("Push Method - Adding at the end of array :             "+arr);

// 2. pop
arr.pop();
console.log("Pop Method Removing from the end of the array :        "+arr);

//3. Unshift => Adding first Element in the array.
arr.unshift("Start");
console.log("UnShift Method - Adding at the start of the array :    "+arr);


// 4. shift => Remove the first element from the array.
arr.shift();
console.log("Shift Method - Removing from the start of the array :  "+arr);

// 5. slice => returns the portion of an array splice(startIndex , endIndex)

    let ar=[1,2,3,4,5,6]
    let pop = ar.slice(0,ar.length);
    console.log(ar);
    console.log(pop);

/* 6.    splice => helps to remove and replace elements in array. splice( startIndex , deleteCount , replaceElement)
         startIndex     = the index from which you want to start deleting the elements.
         deleteCount    = the number of elements you want to delete from start index.
         replaceElement = the element you want to replace with deleting element.
*/
    ar.splice(0,3,"bipin");
    console.log(ar);

// 7. lastIndexOf
let x = fruits.lastIndexOf("Orange")
console.log("Last Index of Orange is :      "+x);
console.log("INdex of first Orange is :     "+fruits.indexOf("Orange"));

let combine = arr.concat(ar);
console.log(combine);

// 8. include

console.log(fruits.includes( "xyz","Mango"))