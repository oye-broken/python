// BOILERPLATE for students — Mini Cart
// Goal: implement updateCart() to compute items, subtotal, tax (5%), and grand total

const qtyA = document.getElementById('qtyA');
const qtyB = document.getElementById('qtyB');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');

const itemsCountEl = document.getElementById('itemsCount');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const grandTotalEl = document.getElementById('grandTotal');

// Prices (read from the DOM or keep these constants)
const priceA = 500; // product A price
const priceB = 300; // product B price

function toFixedTwo(num){
  // TODO: return a string with two decimal places, e.g. 123 -> '123.00'
  return String(num);
}

function updateCart(){
  // TODO: 1) read integer quantities from qtyA and qtyB (treat empty as 0)
  // TODO: 2) compute items = qtyA + qtyB
  // TODO: 3) compute subtotal = qtyA * priceA + qtyB * priceB
  // TODO: 4) compute tax as 5% of subtotal
  // TODO: 5) compute total = subtotal + tax
  // TODO: 6) write the values into the html elements: itemsCountEl, subtotalEl, taxEl, grandTotalEl


}

updateBtn.addEventListener('click', updateCart);
resetBtn.addEventListener('click', () =>{
  qtyA.value = '0';
  qtyB.value = '0';
  updateCart();
});

// Optional: call updateCart on load
updateCart();