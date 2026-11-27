// ლუპები და მასივები

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for( let i = 0; i < 10; i++){
//     if(i % 2 != 0) continue
//     console.log(numbers[i]);
// }

// ფუნქციები

// function declaration
//  function add(a, b){
//     return a + b;
//  }

//  function expressions 
// let add2 = function(a,b){
//     return a + b;
// }

// arrow function

// let add3 = (a, b) => a + b;

// class work 3
// let all = (a,b) => (a + b) / 2;

// console.log(all(3,5));

// let age = (brth) => 2026 - brth;

// console.log(age(2005));


// დავალება JS

// marivebi
let num = (a,b) => ( a > b ? a : b);
console.log(num(1,10));

let num2 = a => a * a;
console.log(num2(3));

let fullName = (saxeli,gvari) => saxeli + gvari ;
console.log(fullName('saxeli','gavri'));

// sashualoebi

const countPositive = (arr) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      count++;
    }
  }

  return count;
};

console.log(countPositive([5, -1, 6, 0, -7, 4,99]));

const findMax = (arr) => {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
};

console.log(findMax([1,3,4,5,2,11]));


const average = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum / arr.length;
};


console.log(average([2,4,4,2]));