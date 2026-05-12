// script.boilerplate.js — BOILERPLATE for students
// Goal: read Celsius input, validate it, convert to Fahrenheit using f = c * 9/5 + 32,
// and display the result in #fahrenheit. Match the instructor format (integers shown
// without decimals; otherwise up to 2 decimal places).

// 1) Select html elements
const form = document.getElementById('convertForm');
const celsiusEl = document.getElementById('celsius').value;
const fahrenheitEl = document.getElementById('fahrenheit');

// 2) Helper: conversion function
function celsiusToFahrenheit(c) {
  fahrenheitEl=(c*1.8)+32;
  // TODO: implement the formula and return the numeric result
  return fahrenheitEl;  // return numeric result
}

// 3) Helper: formatting
function formatNumber(n) {//°F = (°C x 1.8) + 32 

  // TODO: return a string: if n is whole number -> '32', else -> up to 2 decimals
  // Example: 98.6 -> '98.6', 32.000 -> '32'
  return String(n);
}

// 4) Form handler — implement steps below
form.addEventListener('submit', function (e) {
  e.preventDefault();

  // TODO: 1. read input value and parse to number
  fahrenheitEl="";
  celsiusEl=parseInt(celsiusEl).value;
  if(!celsiusEl){
    document.getElementById("fahrenheit").innerHTML="<p>'Please enter a valid number</p>";
  }

  // TODO: 2. validate: if not a number, show 'Please enter a valid number.' and return

  // TODO: 3. compute fahrenheit using celsiusToFahrenheit(c)
  fahrenheitEl=celsiusToFahrenheit(celsiusEl);
  document.getElementById("celsiusToFahrenheit").innerHTML=fahrenheitEl;

  // TODO: 4. format result using formatNumber(f) and display it in fahrenheitEl

});