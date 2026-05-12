function register() {
  let name=document.getElementById("name").value;
  let age=document.getElementById("age").value;
  let phone=document.getElementById("phone").value;
  let email=document.getElementById("email").value;

  // Step 1: Get the values entered by the user using document getElementById with value; 
  // TODO: Store the values entered for name, phone, age, and email

//   const name = /* TODO */
//   const phone = /* TODO */
//   const age = /* TODO */ // Hint: Convert the age value into a number
//   const email = /* TODO */
            

  // Step 2: Get the output area where results will be displayed
//   const outputDiv = /* TODO */ssss
outputdiv=document.getElementById("output")


  // Step 3: Clear any previously displayed content
  // TODO: Set the innerHTML of outputDiv to empty
  /* TODO */ 

  // Step 4: Check if the person is younger than 16
  // TODO: Use an if condition to check age and display a message
  // Hint: Use string concatenation or template literals to include the name
  /* TODO */

  // Step 5: Find which hall the participant belongs to
  // TODO: Use if–else if–else conditions to decide the hall number
  // Age ranges:
  //   16–25 → Hall 1
  //   26–35 → Hall 2
  //   36–70 → Hall 3-+
  
  //   Above 70 → Hall 4
  let hall = "";
  /* TODO */

  // Step 6: Create a table to show the entered details
  // TODO: Build an HTML string that includes rows for:
  // Name, Phone, Age, and Assigned Hall
  // Example structure (for reference only):
  // "<table>" +
  //   "<tr><td><strong>Label</strong></td><td>Value</td></tr>" +
  // "</table>"
  let table = "";
  /* TODO: Build the table HTML as a string */

  // Step 7: Display the table using innerHTML
  // Hint: Assign your table string to outputDiv
  /* TODO */

  // Step 8: Clear the form after displaying the result
  // Hint: Use the reset() method on the form
  /* TODO */
}
