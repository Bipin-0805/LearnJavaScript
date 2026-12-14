class CustomError extends Error{

    constructor(message){
        super(message);
        this.name = "Custom Error Message"
    }
}

// Usage

try{
    throw new CustomError("This is a Custom Error")
}catch(error){

    console.error(error.name);
    console.error(error.message);
   

}
