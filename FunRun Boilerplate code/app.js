function registerFunRun(e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const distance = document.getElementById("distance").value;
  const pace = parseFloat(document.getElementById("estimatedPace").value);
  const size = document.getElementById("tShirtSize").value;
  const isStudent = document.getElementById("isStudent").checked;
  const resultDiv = document.getElementById("result");

  // Clear all previous error messages and results
  resultDiv.innerHTML = "";
  document.getElementById("err-fullName").textContent = "";
  document.getElementById("err-email").textContent = "";
  document.getElementById("err-phone").textContent = "";
  document.getElementById("err-age").textContent = "";
  document.getElementById("err-distance").textContent = "";
  document.getElementById("err-pace").textContent = "";
  document.getElementById("err-shirt").textContent = "";

  let hasError = false;

  // Individual field validations with direct error display
  //TODO

  if (hasError) return; // stop if any validation failed

  // Base fee
  let fee = ""
  //TODO

  // Wave classification
  let wave = "Walking Wave";
  //TODO
  

  // Confirmation code
  const today = new Date();
  const code = `FR-${distance}-${today.getFullYear().toString().slice(-2)}${String(today.getMonth()+1).padStart(2,'0')}${String(today.getDate()).padStart(2,'0')}-${Math.random().toString(36).substring(2,6).toUpperCase()}`;

  // Display result
  let summary =`
    <div class="summary">
     // TODO
    </div>
  `;
  //resultDiv.innerHTML=summary
}
