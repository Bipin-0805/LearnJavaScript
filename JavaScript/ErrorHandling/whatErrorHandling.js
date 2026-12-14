/*

Question: What is error handling in JavaScript?
Answer: Error handling in JavaScript is a mechanism that allows developers to manage and respond to runtime errors in a controlled manner. It involves using constructs like try, catch, and
    finally blocks to catch exceptions and handle them gracefully, preventing the application from crashing and providing meaningful feedback to users or developers.

    question: What is Runtime Error in JavaScript?
    answer: A runtime error in JavaScript is an error that occurs during the execution of a program, as opposed to compile-time errors which are detected before the code runs. Runtime errors can happen due to various reasons such as invalid operations, accessing undefined variables, or calling functions with incorrect arguments. These errors can be caught and handled using error handling techniques like try-catch blocks.

Examples of accessing undefined variables:

    1. Trying to access a variable that has not been declared:
       console.log(nonExistentVariable);

    2. Attempting to call a function that has not been defined:
       nonExistentFunction();

    3. Accessing a property of an undefined object:
       let obj;
       console.log(obj.property);

Examples of calling functions with incorrect arguments:
    1. Calling a function that expects a number with a string:
       function add(a, b) {
           return a + b;
       }

        add("5", 10); // This will result in unexpected behavior or errors.

    

*/



