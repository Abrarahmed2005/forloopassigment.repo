// Q1: Hello World 5 times
// consolefor (var i = 1; i <= 5; i++) {
//   console.log("Hello World");
// }

// // Q2: Counting 1 to 10
// consolefor (var i = 1; i <= 10; i++) {
//   console.log(i);
// }

// // Q3: Multiplication table
// consolevar num = Number(prompt("Enter a number to print its multiplication table"));
// var len = Number(prompt("Enter length of multiplication table"));
// console.log("Multiplication table of " + num + "\nLength " + len);
// for (var i = 1; i <= len; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }

// // Q4: Mobile brands
// consolevar A = ["Nokia", "Samsung", "Apple", "Sony", "Huawei"];
// for (var i = 0; i < A.length; i++) {
//   console.log(A[i]);
// }

// // Q5: Fruits with index
// consolevar fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (var i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }
// console.log("");
// for (var i = 0; i < fruits.length; i++) {
//   console.log("Element at index " + i + " is " + fruits[i]);
// }

// // Q6: Array from user input
// consolevar n = Number(prompt("Enter number of items"));
// var items = [];
// for (var i = 0; i < n; i++) {
//   items[i] = prompt("Enter value for index " + i);
// }
// console.log("Number of items: " + n + "\nItems:\n");
// for (var i = 0; i < items.length; i++) {
//   console.log(items[i]);
// }

// // Q7: Series
// consoleconsole.log("Counting:");
// var line = "";
// for (var i = 1; i <= 15; i++) {
//   line += i + ", ";
// }
// console.log(line);

// console.log("Reverse counting:");
// line = "";
// for (var i = 10; i >= 1; i--) {
//   line += i + ", ";
// }
// console.log(line);

// console.log("Even:");
// line = "";
// for (var i = 0; i <= 20; i += 2) {
//   line += i + ", ";
// }
// console.log(line);

// console.log("Odd:");
// line = "";
// for (var i = 1; i <= 19; i += 2) {
//   line += i + ", ";
// }
// console.log(line);

// console.log("Series:");
// line = "";
// for (var i = 2; i <= 20; i += 2) {
//   line += i + "k, ";
// }
// console.log(line);

// // Q8: Bakery search
// consolevar bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
// var order = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// order = String(order).toLowerCase();
// var found = false;
// for (var i = 0; i < bakery.length; i++) {
//   if (bakery[i] === order) {
//     console.log(order + " is available at index " + i + " in our bakery");
//     found = true;
//     break;
//   }
// }
// if (!found) {
//   console.log("We are sorry. " + order + " is not available in our bakery");
// }

// // Q9: Largest number
// consolevar numbers = [24, 53, 78, 91, 12];
// var largest = numbers[0];
// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] > largest) {
//     largest = numbers[i];
//   }
// }
// console.log("Array items: " + numbers + "\nThe largest number is " + largest);

// // Q10: Smallest number

// var smallest = numbers[0];
// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] < smallest) {
//     smallest = numbers[i];
//   }
// }
// console.log("Array items: " + numbers + "\nThe smallest number is " + smallest);

// // Q11: Smallest and largest together

// var min = numbers[0];
// var max = numbers[0];
// for (var i = 1; i < numbers.length; i++) {
//   if (numbers[i] < min) {
//     min = numbers[i];
//   }
//   if (numbers[i] > max) {
//     max = numbers[i];
//   }
// }
// console.log("Array items: " + numbers + "\nThe smallest number is " + min + "\nThe largest number is " + max);

// // Q12: Multiples of 5

// line = "";
// for (var i = 5; i <= 100; i += 5) {
//   line += i + ", ";
// }
// console.log(line);

// // Q13: Table

// var students = ["Ali", "Sami", "Taha", "Inam"];
// var scores = [58, 73, 89, 90];
// var table = [];
// for (var i = 0; i < students.length; i++) {
//   table.push({ Students: students[i], Scores: scores[i] });
// }
// console.table(table);

// // Q14: Print until stop value

// var list = [12, 45, 3, 22, 34, 50];
// var stop = Number(prompt("Enter stop value (12, 45, 3, 22, 34, 50)"));
// if (list.indexOf(stop) === -1) {
//   console.log(stop + " is not in the array");
// } else {
//   var result = "";
//   for (var i = 0; i < list.length; i++) {
//     result += list[i] + ", ";
//     if (list[i] === stop) {
//       break;
//     }
//   }
//   console.log(result);
// }

// // Q15: Nested loops

// var grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// for (var i = 0; i < grid.length; i++) {
//   var row = "";
//   for (var j = 0; j < grid[i].length; j++) {
//     row += grid[i][j] + " ";
//   }
//   console.log(row);
// }

// // Q16: Decrease by 0.5

// var value = Number(prompt("Enter a number"));
// line = "";
// for (var x = value; x >= 0; x -= 0.5) {
//   line += x + ", ";
// }
// console.log(line);

// // Q17: Even / odd reporter

// for (var i = 0; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i + " is even");
//   } else {
//     console.log(i + " is odd");
//   }
// }

// // Q18: Product of odd numbers 1 to 7

// var product = 1;
// for (var i = 1; i <= 7; i += 2) {
//   product *= i;
// }
// console.log("The product of the odd integers from 1 to 7 is " + product);

// // Q19: Wedge of stars

// var stars = Number(prompt("Initial number of stars"));
// for (var i = stars; i >= 1; i--) {
//   var star = "";
//   for (var j = 1; j <= i; j++) {
//     star += "*";
//   }
//   console.log(star);
// }

// Q20: Patterns

var lines = Number(prompt("Enter number of lines for patterns"));

console.log("a.");
for (var i = 1; i <= lines; i++) {
  var star = "";
  for (var j = 1; j <= 5; j++) {
    star += "*";
  }
  console.log(star);
}

console.log("b.");
for (var i = 1; i <= lines; i++) {
  var star = "";
  for (var j = 1; j <= i; j++) {
    star += "*";
  }
  console.log(star);
}

console.log("c.");
for (var i = lines; i >= 1; i--) {
  var star = "";
  for (var j = 1; j <= i; j++) {
    star += "*";
  }
  console.log(star);
}