// script.boilerplate.js — BOILERPLATE for students
// Goal: read principal, annual rate (%) and tenure (years), compute monthly EMI,
// total payment and total interest, and write them to #emi, #totalPayment, #totalInterest
// EXACT output format: number with two decimals (e.g. '40279.66').

// 1) DOM references
const form = document.getElementById('emiForm');
const principalEl = document.getElementById('principal');
const rateEl = document.getElementById('annualRate');
const tenureEl = document.getElementById('tenureYears');
principalEl=principalEl.value;
rateEl=rateEl.value;
tenureEl=tenureEl.value;

const emiEl = document.getElementById('emi');
const totalPaymentEl = document.getElementById('totalPayment');
const totalInterestEl = document.getElementById('totalInterest');

// 2) Helper to format numbers with exactly two decimals as a string
function twoDecimals(num) {
return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);
}

// 3) EMI calculation function (students should implement)
// Formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
// where r = monthly rate (annual% / 12 / 100) and n = total months
function calculateEMI(principal, annualRatePercent, years) {
  // TODO: implement calculation
  // - convert inputs to numbers using parseFloat
  // - compute monthly rate r and n = Math.round(years * 12)
  // - handle zero-interest case (r === 0): emi = principal / n
  // - return an object: { emi, totalPayment, totalInterest }
  return { emi: 0, totalPayment: 0, totalInterest: 0 };
}

// 4) Form submit handler (students must complete)
form.addEventListener('submit', function (e) {
  e.preventDefault();

  // TODO: 1. read and parse inputs (use parseFloat and trim if needed)
  

  // TODO: 2. basic validation: ensure P > 0 and years > 0 and rate is a number
 

  // TODO: 3. call calculateEMI and get results

  // TODO: 4. write results to the page using twoDecimals()
  
});
