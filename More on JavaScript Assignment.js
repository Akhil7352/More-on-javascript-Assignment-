// Que 1. Understanding Arrow Functions & Lexical this
// Consider the following code and predict the output. Explain why the behavior occurs.

// Ans:- 

const person = {
    name: "alice",
    greet: function () {
        setTimeout(()=>{
            console.log(`Hello, my name is ${this.name}`);
        },1000);
    }
}
person.greet();

// In the console it print (Hello, my name is alice).
/* 
1. Execution Flow:- person.greet() pointing to the greet method inside the person and it executed with this because greet is a regular function called as a method of person.

2. Arrow functions do not have their own this binding. Instead, they inherit the this value from the enclosing lexical scope (the surrounding function or context where the arrow function is defined). So in setTimeout is called with an arrow function as its callback, So arrow function captures the this value from the greet method scope, which is the person object.

3. After 1 sec it print the (Hello, my name is alice).

4. Lexical scope means a function can access variables from the scope in which it is defined, not where it is called.
    So, if a regular function is written inside another function, the inner (child) function can use variables declared in the outer (parent) function — because of lexical scoping.
*/

// ----------------------------------------------------------------------------------------

// Q2: Convert Traditional Functions to Arrow Functions.
// Rewrite the following function using arrow functions without changing the behavior:

// Ans:- 

const multiply = (a, b) => {
    return a * b;
}

const obj = {
    value: 10,
    add(num) {
        return this.value + num;
    }
};
console.log(multiply(5, 3));
console.log(obj.add(5));

// -----------------------------------------------------------------------------------------

// Q3: Handling Errors in Async-Await (Try-Catch Required).
// Modify the following function to use async-await and proper error handling (try-catch).

function fetchData() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            let success = Math.random() > 0.5;
            success ? res("Data Received") : rej("Error fetching data");
        }, 2000);
    });
}

async function handleData() {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

handleData();

// -----------------------------------------------------------------------------------------------

// Q4: Async Function with Multiple Await Calls

// Write an async function that:
// 1. Fetches user data after 1 second.
// 2. Fetches order details after 2 seconds.
// 3.  Fetches payment status after 3 seconds.
// 4.  Logs the final "Order completed" message.
// 5.  Use await to ensure each step executes sequentially.

async function processOrder() {
    const fetchwithDelay = (data, delay) => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log(`Fetched: ${data}`);
                resolve(data)
            }, delay)
        })
    };

    try {
        const userData = await fetchwithDelay("User Data", 1000);
        const orderDetails = await fetchwithDelay("Order Details", 2000);
        const paymentStatus = await fetchwithDelay("Payment Status", 3000);

        console.log("Order completed with:",{
            userData,
            orderDetails,
            paymentStatus
        });
    }

    catch (error){
        console.error("Error processing order:", error);
    }
};

processOrder();

// -----------------------------------------------------------------------------------------------------

// Q5: Handling Synchronous Errors with try-catch.

// Write a function that:
// 1. Accepts a string input.
// 2. Converts it to a number and returns its square.
// 3. Uses try-catch to handle cases where the input is not a valid number.
// 4. If the error occurs, return "Invalid Input" instead of crashing.

function conversionStringToNumToSquare (value){

    try{
        const number = Number(value);

        if(isNaN(number)){
            throw new Error("Invalid number conversion");
        }

        return number * number;
    }

    catch(error){
        return "Invalid Input";
    }
}

console.log(conversionStringToNumToSquare("5"));
console.log(conversionStringToNumToSquare("3.2")); 
console.log(conversionStringToNumToSquare("abc")); 
console.log(conversionStringToNumToSquare(""));     
console.log(conversionStringToNumToSquare(null)); 

// ----------------------------------------END-----------------------------------------------

