function register() {
  // Step 1: Get the values entered by the user using document getElementById with value;
  // TODO: Store the values entered for name, phone, age, and email
//   const name = /* TODO */;
//   const phone = /* TODO */;
//   const age = /* TODO */; // Hint: Convert the age value into a number
//   const email = /* TODO */;
const name=document.getElementById("name").value;
const phone=document.getElementById("phone").value;
let age=document.getElementById("age").value;
const email=document.getElementById("email").value;
age=parseInt(age);

  // Step 2: Get the output area where results will be displayed
  const outputDiv = document.getElementById("output");

  // Step 3: Clear any previously displayed content
  // TODO: Set the innerHTML of outputDiv to empty
  /* TODO */
  outputDiv.innerHTML="";

  // Step 4: Check if the person is younger than 16
  // TODO: Use an if condition to check age and display a message
  // Hint: Use string concatenation or template literals to include the name
  // Example message: “Sorry <name>, registration is not open for participants below 16 years.”
  /* TODO */
if(age<16){
  outputDiv.innerHTML='<p>"Sorry" '+  name  + '", registration is not open for participants below 16 years."'
}
  // Step 5: Find which auditorium the participant belongs to
  // TODO: Use if–else if–else conditions to decide the auditorium number
  // Age ranges:
  //   16–25 → Auditorium 1
  //   26–35 → Auditorium 2
  //   36–70 → Auditorium 3
  //   Above 70 → Auditorium 4
  let auditorium = "";
  if(age>=16 && age<=25){
    auditorium="Auditorium 1";
  }
  else if(age>=26 && age<=35){
    auditorium="Auditorium 2";

  }
  else if(age>=36&&age<=70){
    auditorium="Auditorium 3";
  }
  else if(age>70){
    auditorium="Auditorium 4"
  }
  else{
    outputDiv.innerHTML="<p>Sorry, we do not have a batch for you yet.</p>";
    return ;
  }

  /* TODO */

  // Step 6: Create a table to show the entered details
  // TODO: Build an HTML string that includes rows for:
  // Name, Phone, Age, and Assigned Auditorium
  // Example structure (for reference only):
  // "<table>" +
  //   "<tr><td><strong>Label</strong></td><td>Value</td></tr>" +
  // "</table>"
  let table = "<table border='1' cellpadding='8'>" + "<tr><td><strong>Name</strong></td> <td>" + name + "</td></tr>" + "<tr><td>Phone<strong></strong></td> <td>" + phone + "</td></tr>" + "<tr><td><strong>Age</strong></td> <td>" + age + "</td></tr>" + "<tr><td><strong>Auditorium</strong></td> <td>" + auditorium + "</td></tr>" + "</table>";
  
  /* TODO: Build the table HTML as a string */

  // Step 7: Display the table using innerHTML
  // Hint: Assign your table string to outputDiv 
  /* TODO */outputDiv.innerHTML=table;

  // Step 8: Clear the form after displaying the result
  // Hint: Use the reset() method on the form
  
  document.getElementById("tedForm").reset();
}
