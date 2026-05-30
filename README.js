//Task1: forEach() method:

let cities = ["newyork", "chicago", "missouri", "boston", "houston"];
let captialized = cities.forEach(city => {
    console.log( city.toUpperCase()); 
});   // output: NEWYORK
               //CHICAGO
              //MISSOURI
              //BOSTON
              //HOUSTON 
 



//Task2: map() method:

   let numbers = [1, 2, 3, 4, 5];
   let squares = numbers.map(num => num * num);
   console.log(squares); // output: [1, 4, 9, 16, 25]


//Task3: filter() method:

   let scores = [85, 42, 90, 75, 30, 100];
   let highScores = scores.filter(score => score >= 80);
   console.log(highScores);  // output: [85, 90, 100]


//Task4: find(), findindex() methods:

let favoriteFood = ["pizza", "burger", "pasta", "boiledeggs", "chipotle"];
let first = favoriteFood.find(food => food.length > 4);
let foodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(first); // output: pizza
console.log(foodIndex); // output: 0


//Task5:  some(), every() methods:

let temperatures = [50, 100, 90, 150, 200];
let highTemp = temperatures.some(temp => temp > 90);
let allTemp = temperatures.every(temp => temp > 90);
console.log(highTemp);  // output: true
console.log(allTemp);   // output: false



//Task6: reduce() method:

let prices = [50, 20, 10, 25];
let totalBudget = prices.reduce((budget, price) => budget - price, 100);
console.log(totalBudget); // output: -5 out of budget.