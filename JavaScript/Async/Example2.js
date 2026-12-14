// Chef Example 

console.log("Customer 1 Arrived")

console.log("TaKe Order 1")
console.log("Cooking Order 1")
setTimeout(()=>{
    console.log("Order 1 Cooked")
    console.log("Serve Order 1")
},3000);

console.log("Customer 2 Arrived")
console.log("Take Order 2")
console.log("Cooking Order 2")
setTimeout(()=>{
    console.log("Order 2 Cooked","\nServe Order 2")
    
},1000);
console.log("Waiting for 3rd Customer......")