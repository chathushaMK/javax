// Simple JavaScript Utilities

// 1. Greet function
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. Calculator functions
const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => b !== 0 ? a / b : "Cannot divide by zero",
};

// 3. Array utilities
const arrayUtils = {
  sum: (arr) => arr.reduce((acc, num) => acc + num, 0),
  average: (arr) => arrayUtils.sum(arr) / arr.length,
  filterEven: (arr) => arr.filter((num) => num % 2 === 0),
  filterOdd: (arr) => arr.filter((num) => num % 2 !== 0),
};

// 4. String utilities
const stringUtils = {
  reverse: (str) => str.split("").reverse().join(""),
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
  isPalindrome: (str) => str === stringUtils.reverse(str),
};

// 5. Simple todo list
let todos = [];



function addTodo(task) {
  todos.push({ id: todos.length + 1, task, completed: false });
  return `Added: ${task}`;
}

function completeTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = true;
    return `Completed: ${todo.task}`;
  }
  return "Todo not found";
}




function listTodos() {
  return todos;
}



// Example usage
console.log(greet("World")); // Hello, World!
console.log(calculator.add(5, 3)); // 8
console.log(arrayUtils.sum([1, 2, 3, 4, 5])); // 15
console.log(stringUtils.capitalize("hello")); // Hello
console.log(stringUtils.isPalindrome("racecar")); // true
console.log(addTodo("Learn JavaScript")); // Added: Learn JavaScript
console.log(listTodos()); // Shows todos
