

function fibonacci(number){

    let x = 0
    let y = 1
    
    let pattern = [x , y ]

    console.log(pattern);

    for(let i=0; i<=number-2; i++){
        let z = x+y;
        pattern.push(z)
        x=y;
        y=z
    }

    console.log(pattern);
    

}

fibonacci(10);