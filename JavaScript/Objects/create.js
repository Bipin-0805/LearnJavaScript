/* 

Objects is a dynamic data structure which are used to store collection of related data in key-value pairs

*/

class Student{
    constructor(name,age){
        this.name=name;
        this.age=age;
         }

         intro(){
            console.log(`My name is :  ${this.name} and age is :  ${this.age}`);
         }
}

let Student1 = new Student("bipin",28);
let Student2 = new Student("Pawan",32)

Student1.intro();
Student2.intro();
