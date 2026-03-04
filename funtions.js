// Function - A block of code that perfoms a specific task
//some fuctions require input (arguments/parameters)


function checkAge(year){
    let age = 2026 - year;

    if(age >= 18){
        console.log("Welcome to EABL");
    }else{
        console.log("You are not allowed to this website");
    }
}

//calling/invoking the function
checkAge(2010)
checkAge(1990)
checkAge(2005)
checkAge(2022)


//write a function that check if an input/given number is divisible by 5
function checkDivisibleBy5(num){
    if(num % 5 === 0){
        console.log(num + " is divisible by 5");
    }else{
        console.log(num + " is not divisible by 5");
    }
}

checkDivisibleBy5(20)
checkDivisibleBy5(17)
checkDivisibleBy5(34)
checkDivisibleBy5(2009050)


// == comparison -- allows for type coersion
console.log(6 === '6')
//return value --- the output/result of a function
function multiplyNumbers(first,second,third){
    return first * second * third;
}

// the return values stores the results in the function call(like variables)

//write a funcyion that takes in a number,returns true if the number is even and false if the number is odd

//write a function that takes a string and returns the number of characters in the string

//write a function that takes an array of numbers as input ,uses as input ,uses a loop to calculate the sum of all the numbers in the array and returns the sum

