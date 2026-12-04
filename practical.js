// ---------- Q1: Print even numbers from 1 to 100 ----------
console.log("Q1: Even numbers from 1 to 100");
let evens = [];
for (let i = 2; i <= 100; i += 2) {
  evens.push(i);
}
console.log(evens.join(" "));

// ---------- Q2: Calculator using switch ----------
function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        return "Error: cannot divide by zero";
      }
      return a / b;
    default:
      return "Error: invalid operator";
  }
}

console.log("\nQ2: Calculator");
console.log("10 + 5 =", calculate(10, 5, "+"));
console.log("10 - 5 =", calculate(10, 5, "-"));
console.log("10 * 5 =", calculate(10, 5, "*"));
console.log("10 / 5 =", calculate(10, 5, "/"));
console.log("10 / 0 =", calculate(10, 0, "/"));

// ---------- Q3: findTax() using switch ----------
function findTax(salary) {
  switch (true) {
    case salary <= 0:
      return 0;
    case salary <= 500000:
      return salary * 0; // 0%
    case salary <= 1000000:
      return salary * 0.1; // 10%
    case salary <= 1500000:
      return salary * 0.2; // 20%
    default:
      return salary * 0.3; // 30%
  }
}

console.log("\nQ3: Tax");
console.log("Salary 400000  -> Tax:", findTax(400000));
console.log("Salary 800000  -> Tax:", findTax(800000));
console.log("Salary 1200000 -> Tax:", findTax(1200000));
console.log("Salary 2000000 -> Tax:", findTax(2000000));

// ---------- Q4: Sum of products of corresponding digits ----------
function sumOfDigitProducts(n1, n2) {
  let sum = 0;
  while (n1 > 0 || n2 > 0) {
    let digit1 = n1 % 10; // last digit of n1 (0 if n1 is finished)
    let digit2 = n2 % 10; // last digit of n2 (0 if n2 is finished)
    sum += digit1 * digit2;
    n1 = Math.floor(n1 / 10); // remove last digit
    n2 = Math.floor(n2 / 10);
  }
  return sum;
}

console.log("\nQ4: Sum of products of digits");
console.log("6 and 34 ->", sumOfDigitProducts(6, 34)); // 24