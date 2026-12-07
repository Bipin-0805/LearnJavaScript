let arr=[2,5,4,9,6,3,10]

let max=-Infinity;
let secondMax =-Infinity;

for(const num of arr){
    if(num > max){
        secondMax = max;
        max =num;
    }else if(num >secondMax && num < max){
        secondMax = num;
    }
}

console.log(secondMax);
console.log(max);