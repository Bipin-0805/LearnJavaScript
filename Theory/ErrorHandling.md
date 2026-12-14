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


# Practise Questions for Error Handling in JavaScript
## Question 1: What is the purpose of error handling in JavaScript?
answer 1: The purpose of error handling in JavaScript is to manage and respond to runtime errors in a controlled manner, preventing the application from crashing and providing meaningful feedback to users or developers.

## Question 2: Explain the difference between runtime errors and compile-time errors in JavaScript.
answer 2: Runtime errors occur during the execution of a program, while compile-time errors are detected before the code runs. Runtime errors can happen due to invalid operations or accessing undefined variables, while compile-time errors are typically syntax errors or type mismatches.

## Question 3: How can you catch and handle runtime errors in JavaScript?
answer 3: You can catch and handle runtime errors in JavaScript using try-catch blocks. The code that may throw an error is placed inside the try block, and if an error occurs, it is caught in the catch block where you can handle it appropriately.

## Question 4: Provide an example of a runtime error caused by accessing an undefined variable.
answer 4: An example of a runtime error caused by accessing an undefined variable is:
```javascript
let obj;
console.log(obj.property);
``` 

## Question 5: How can you create a custom error in JavaScript? Provide an example.
- You can create a custom error in JavaScript by extending the built-in Error class. Here's an example:
```javascript
class CustomError extends Error {
    constructor(message) {
        super(message);
        this.name = "CustomError";
    }
}
```

## Question 6: What is the role of the try, catch, and finally blocks in error handling?
- The try block contains code that may throw an error, the catch block is used to handle the error if it occurs, and the finally block contains code that will execute regardless of whether an error occurred or not. This structure allows for graceful error handling and cleanup operations.
Example scenario how we will be using in playwright for testing:

```javascript
try {
    // Code that may throw an error
} catch (error) {
    // Handle the error
} finally {
    // Code that will execute regardless of whether an error occurred
}
```

# Practise Codeing Questions for Error Handling in JavaScript with PlayWright.
q1: Write a Playwright test that navigates to a webpage and attempts to click a button that may not exist. Use error handling to catch any exceptions and log an appropriate message.
```javascript
const { test, expect } = require('@playwright/test');

test('Click button that may not exist', async ({ page }) => {
    await page.goto('https://example.com');
    try {
        await page.click('#non-existent-button');
    } catch (error) {
        console.error('Error occurred while clicking the button:', error.message);
    }
});
```