<h1 align="center"> Error Handling </h1>

## What is Error Handling in JavaScript?
```
   * Error handling in JavaScript is a mechanism that allows developers to manage and respond to runtime errors in a controlled    manner. It involves using constructs like try, catch, and 
   * finally blocks to catch exceptions and handle them gracefully, preventing the application from crashing and providing meaningful feedback to users or developers.
```

## What is Runtime Error in JavaScript?
```
A runtime error in JavaScript is an error that occurs during the execution of a program, as opposed to compile-time errors which are detected before the code runs. Runtime errors can happen due to various reasons such as invalid operations, accessing undefined variables, or calling functions with incorrect arguments. These errors can be caught and handled using error handling techniques like try-catch blocks.
```

## Examples of accessing undefined variables:
```
1. Trying to access a variable that has not been declared:
       console.log(nonExistentVariable);

2. Attempting to call a function that has not been defined:
       nonExistentFunction();

3. Accessing a property of an undefined object:
       let obj;
       console.log(obj.property);
```

## Examples of calling functions with incorrect arguments:
```
 1. Calling a function that expects a number with a string:
      
       function add(a, b) {
           return a + b;
       }

        add("5", 10); // This will result in unexpected behavior or errors.


 2. Calling a function that expects an array with a non-array argument:
       function processArray(arr) {
           return arr.map(item => item * 2);
       }

        processArray("notAnArray"); // This will throw a TypeError.
```


<h1 align="left"> Custom Errors </h1>

## How to Create Custom Errors in JavaScript?
```
   In JavaScript, you can create custom errors by extending the built-in Error class. This allows you to define your own error types with specific properties and messages. Here's an example of how to create a custom error:

   // Creating a custom error class

   class CustomError extends Error {
       constructor(message) {
           super(message); // Call the parent class constructor with the error message
           this.name = "CustomError"; // Set the name of the error
       }
   }



   // Usage:

   try {
       throw new CustomError("This is a custom error message.");
   } catch (error) {
       console.error(error.name); // Output: CustomError
       console.error(error.message); // Output: This is a custom error message.
   }
```