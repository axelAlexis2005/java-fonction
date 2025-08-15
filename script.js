// Example function function
function exampleFunction() {
  console.log('Function in script.js called!');
}
// Sound effect
function playClickSound() {
  const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
  audio.volume = 0.3;
  audio.play();
}

// Theme switcher functiona
const themeBtn = document.getElementById('themeToggle');
const themes = ['light', 'dark', 'surreal'];
let currentTheme = 0;

themeBtn.addEventListener('click', () => {
  document.body.className = themes[currentTheme];
  currentTheme = (currentTheme + 1) % themes.length;
});

// String Functions functions
function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function runStringFunctions() {
  playClickSound();
  const input = document.getElementById('stringInput').value;
  const results = `
    <strong>Reversed:</strong> ${reverseString(input)}<br>
    <strong>Character Count:</strong> ${countCharacters(input)}<br>
    <strong>Capitalized:</strong> ${capitalizeWords(input)}
  `;
  document.getElementById('stringResults').innerHTML = results;
}

// Array Functions
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

function runArrayFunctions() {
  playClickSound();
  const input = document.getElementById('arrayInput').value;
  const arr = input.split(',').map(Number);
  const results = `
    <strong>Max:</strong> ${findMax(arr)}<br>
    <strong>Min:</strong> ${findMin(arr)}<br>
    <strong>Sum:</strong> ${sumArray(arr)}<br>
    <strong>Even Numbers:</strong> ${filterArray(arr, n => n % 2 === 0).join(', ')}
  `;
  document.getElementById('arrayResults').innerHTML = results;
}

// Math Functions
function factorial(n) {
  if (n < 0) return 'Undefined';
  return n === 0 ? 1 : n * factorial(n - 1);
}

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  const sequence = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) sequence.push(0);
    else if (i === 1) sequence.push(1);
    else sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

function runMathFunctions() {
  playClickSound();
  const n = parseInt(document.getElementById('mathInput').value);
  const results = `
    <strong>Factorial:</strong> ${factorial(n)}<br>
    <strong>Is Prime:</strong> ${isPrime(n)}<br>
    <strong>Fibonacci (${n} terms):</strong> ${fibonacci(n).join(', ')}
  `;
  document.getElementById('mathResults').innerHTML = results;
}
