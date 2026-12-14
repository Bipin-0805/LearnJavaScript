
// Creating Array via Array Literals. Most commly Used Method !!

let array_1 = [1,2,3,6,5,4,10,8,9]
let siblings = ["Bipin","Pawan","Gaurav","Sourav","Rahul","Nitesh","Akku","Arpit","Sailesh","Aditya","Milan","Shivank"]
let mix = [1,"Bipin",2,"Pawan",3,"Gaurav",true];
let empty =[];



//Using new keyword

let array_2 = new Array(10,20,30,40,50);
console.log(array_2);

// Create array using new keyword.
let array_3 = new Array(5); // it will create an empty array of length 5. Output: [<5 empty items>]
console.log(array_3);



// array.push() => adding value at the end of the array.

array_2.push(60);
console.log(array_2);

// array.unshift() => adding value at the start of the array.
array_2.unshift(70);
console.log(`length of an array is : ${array_2.length} 
array elements are : ${array_2}`)

console.log("===================================Add the First Element in an array======================================")
console.log("original array : "+array_2)
array_2.unshift("xyz");
console.log(`length of an array is : ${array_2.length} 
array elements are : ${array_2}`)

console.log("===================================Remove the First Element from an array======================================")

// array.shift() => Remove the First Element from an array
console.log("original array : "+array_2)
array_2.shift();
console.log(`length of an array is : ${array_2.length} 
array elements are : ${array_2}`)


console.log("=======================Remove Element from the Beginning from an Empty Array===========================")
console.log(empty.shift());
console.log(`length of an array is : ${empty.length} 
array elements are : ${empty}`)

console.log("===================================Remove Array from END======================================")
console.log("original array : "+array_2)
array_2.pop();
console.log(`length of an array is : ${array_2.length} 
array elements are : ${array_2}`)

console.log("===================================Print array from index's as user specifices()======================================")
console.log("Original Array : "+array_2);
let result = array_2.slice(2,5);  // it returns the new modified array instead of working on the same array.
console.log(result);  