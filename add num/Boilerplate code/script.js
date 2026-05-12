// script.boilerplate.js — BOILERPLATE for students
// Goal: Read two numbers from the form, validate them, compute their sum,
// and show the result inside #sumResult exactly as the instructor solution does.

// 1) Select DOM elements
const form = document.getElementById('addForm');
const num1El = document.getElementById('num1').value;
const num2El = document.getElementById('num2').value;
const sumResult = document.getElementById('sumResult');

// 2) Helper: parse a number safely
function parseNumber(value) {
// TODO: parse the value into a float and return NaN if invalid
return parseFloat(value); // students may replace/extend this
}

// 3) Form submit handler — implement the TODOs
form.addEventListener('submit', function (e) {
e.preventDefault();

// TODO: 1. read values from num1El and num2El and trim them if needed


// TODO: 2. convert inputs to numbers using parseNumber()


// TODO: 3. validate inputs — if either is NaN, show message 'Please enter valid numbers.'
// and return early

// TODO: 4. compute the sum and display it as plain text inside sumResult
// The test expects the sum shown as just the number (e.g. '12')

});