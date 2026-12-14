class Student{

  

    constructor(name,age){

        this.name = name;
        this.age = age ;
    }

    displayInfo(){
        console.log(`Name of the student is : ${this.name}`)
        console.log(`Age of the student is : ${this.age}`)
    }
}


    let Student1 = new Student("bipin",28)
    let Student2 = new Student("pawan",32)
    Student1.displayInfo();
    Student2.displayInfo();
