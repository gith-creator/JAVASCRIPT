let names= ["John", "Jane", "Doe", "Smith", "Emily"];

console.log(names[4]); 
names.push("Michael");//adds an element to the end of the array
console.log(names);
names.pop();//removes the last element of the array
console.log(names);
names.unshift("Alice");//adds an element to the beginning of the array
console.log(names);

names.shift();//removes the first element of the array
console.log(names[0]);
names.includes("Jane");//checks if the array includes a specific element
console.log(names.includes("Jane"));
names.indexOf("Doe");//returns the index of the first occurrence of a specified value in the array, or -1 if it is not found
console.log(names.indexOf("Doe"));


//chck what below arrays methods do and how they work
//rerverse(), sort(), slice(), splice(), concat(), join()
//create an array with 20 numbers and filter out the prime numbers from the array and print the prime numbers to the console.

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let primeNumbers = numbers.filter(num => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
});





//1. Write a function that takes an array of numbers and returns the sum of all the numbers.
function sumArray(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
//2. Write a function that takes an array and returns the largest number in the array.
    return sum;
}
function largestNumber(arr){
    let largest = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i];
        }
//3. Write a function that counts how many even numbers are in an array.
    }return largest;
}   
function countEvenNumbers(arr){
    let count = 0;
//4. Write a function that returns the index of the first negative number in an array, or -1 if there are none.
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            count++;
        }
//5. Write a function that takes an array and returns a new array with only the positive numbers.
    }return count;
}   
function positiveNumbers(arr){
    let positiveArr = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > 0){
            positiveArr.push(arr[i]);
        }
//6. Write a function that checks if a given number exists in an array.
    }return positiveArr;
}   
function numberExists(arr, num){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === num){
            return true;
        }
    }
//7. Write a function that takes an array and returns the smallest number in the array.
    return false;
}
function smallestNumber(arr){
    let smallest = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] < smallest){
            smallest = arr[i];
        }
    }return smallest;
}
//8. Write a function that counts how many times a specific value appears in an array.
function countOccurrences(arr, value){
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === value){
            count++;
        }
    }return count;
}
//9. Write a function that returns true if all numbers in an array are greater than 10, otherwise false.
function allGreaterThan10(arr){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] <= 10){
            return false;
        }
    }return true;
}

//10. Write a function that finds the sum of all odd numbers in an array.
function sumOddNumbers(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 !== 0){
            sum += arr[i];
        }
    }return sum;
}
//11. Write a function that takes an array and returns the average of the numbers.
function average(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum / arr.length;
}

//12. Write a function that finds the difference between the largest and smallest numbers in an array.
//13. Write a function that takes an array and returns a new array with all numbers multiplied by 2.
//14. Write a function that returns the last element of an array.
//15. Write a function that takes an array and a number, and returns true if the number is found at an even index.
//16. Write a function that counts how many numbers in an array are greater than a given value.
//17. Write a function that returns the sum of numbers at even indexes in an array.
//18. Write a function that takes an array and returns true if the array is sorted in ascending order.
//19. Write a function that takes an array and returns the second largest number.
//20. Write a function that takes an array and returns the number of elements that are both positive and even.
//21. Write a function that counts how many times a specific character appears in a string.
//22. Write a function that returns the number of vowels in a string.
//23. Write a function that reverses a string and returns the reversed version.
//24. Write a function that checks if a string is a palindrome (reads the same forwards and backwards).
//25. Write a function that counts the number of words in a string, assuming words are separated by a single space.


