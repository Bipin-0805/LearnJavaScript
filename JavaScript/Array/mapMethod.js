let arr = ["BMW","JEEP","TATA","BYD","MAHINDRA","AUDI","PORCHE"];

// Method 1 :

function a(ax){
    return ax
}

let aw = arr.map(a);
//console.log(aw)


// Method 2 : 

arr.map((e)=>{
    console.log(e)
})

/* Example - Convert Celcius temperature array into Fehrenheit */

let cTemp = [0,10,20,30,40,50,60,70,80,90,100]

let fTemp = cTemp.map((e)=>{
    return e*(9/5)+32   })
console.log(fTemp);


cTemp.map((e)=>{console.log(e)});