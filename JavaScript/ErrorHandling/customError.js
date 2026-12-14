function checkAge(){
    if(age<18){
        throw new Error("Age should be 18 or above")
    }
}

function applyDL(age){
    console.log("waiting for approval...");
    try{
        checkAge(age)
    }catch(error){
        console.log(error.message)
    }
    console.log("program ends")
}

applyDL(18)