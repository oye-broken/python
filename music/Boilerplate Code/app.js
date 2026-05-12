function register() {
 // Step 1: Get all input values using document getElementById value;
  // e.g to fetch name document.getElementById("name").value;
  // TODO: Fetch values for name, phone, age, 
  // const name = /* TODO */;
  const name= document.getElementById("name").value;
  const phone= document.getElementById("phone").value;
  const age= Number( document.getElementById("age").value);
  // const phone = /* TODO */;
  // const age = /* TODO */; // Hint: Convert to number

  // Step 2: Clear previous output
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = "";

  // Step 3: Check if age in empty
  // TODO : if age is empty print "Not Eligible"
  /* TODO*/
  if (!age) {
    outputDiv.innerHTML = "Not Eligible";
    return;
  }



  // Step 4: Determine which pass type the participant gets
  // Age groups:
  //   Below 12 → Not Eligible
  //   12–20 → Student Pass
  //   21–40 → General Pass
  //   41+ → Premium Pass
  // TODO: Use if–else conditions to decide the correct pass type
  let passType = "";
  if (age < 12) {
    outputDiv.innerHTML = "Not Eligible";
    if(age>=12 && age<=20){
      passType = "Student Pass";
    }
    else if(age>=21 && age<=40){
      passType = "General Pass";
    } else if (age>=41) { 
      passType = "Premium Pass";
      return;
    }
  }
  /* TODO */

  // Step 5: Create the result table
  // TODO: Build an HTML string for the table
  // Example structure:
  // "<table>" +
  //   "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
  //   "<tr><td><strong>Pass Type</strong></td><td>" + passType + "</td></tr>" +
  // "</table>"
  let table = "<table>" +
    "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
    "<tr><td><strong>Pass Type</strong></td><td>" + passType + "</td></tr>" +
    "</table>";
  /* TODO */

   // Step 6: Display the table on the page to outputDiv using innerHTML instead of getContent
  /* TODO */

outputDiv.innerHTML = table;  
  // Step 6: Clear the form
  // Hint: Use document.getElementById("form").reset()
  /* TODO */
document.getElementById("form").reset();
  // 🔴 Important:
  // The text for pass names must match exactly (e.g. “Student Pass”)
  // for the Playwright test cases to pass.
}
