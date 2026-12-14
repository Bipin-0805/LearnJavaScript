// Synchronous Programming
console.log("---".repeat(5),"Synchronous Programming","---".repeat(5))
console.log("Start")
console.log("Task 1")
console.log("Task 2")
console.log("End")



// Asynchronous Programming

console.log("---".repeat(5),"Asynchronous Programming","---".repeat(5))
console.log("Start")

setTimeout(()=>{
    console.log("Task 1 gets Executed after 1 second of timeout specified.")
    console.log("_".repeat(58))
},1000);

console.log("End");




