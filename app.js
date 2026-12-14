const student = {
    fullName : "Bipin Sharma",
    marks : 94.4,

    printMarks : function () {
        console.log("marks : ",this.marks)

    }
}


let employee =  {

    calTax() {

    console.log("tax rate is 10%");
    }

}

const karanArjun = {
    salary : 50000
}


karanArjun.__proto__=employee;
