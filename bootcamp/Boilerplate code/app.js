function register() {
  // Step 1: Get all input values using document getElementById value;
  // e.g to fetch name document.getElementById("name").value;
  // TODO: Fetch values for name, email, age, and preferred language
  // const name = /* TODO */;
  // const email = /* TODO */;
  // const age = /* TODO */; // Hint: Convert age to a number
  // const language = /* TODO */;
  const name=document.getElementById("name").value;
  let age=document.getElementById("age").value;
  const email=document.getElementById("email").value;
  const language=document.getElementById("language").value;
age=parseInt(age);
  // Step 2: Clear previous output
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = "";

  // Step 3: Check if age in empty
  // TODO : if age is empty print "Sorry, we do not have a batch for you yet."
  /* TODO*/
  if(!age){
    outputDiv.innerHTML="<p>Sorry, we do not have a batch for you yet.</p>";
    return;
  }

  // Step 4: Determine which batch the participant belongs to
  // Age groups:
  //   13–18 → Teen Coders Batch
  //   19–25 → College Coders Batch
  //   26–40 → Professional Batch
  //   Above 40 → Weekend Learners
  // TODO: Use if–else conditions to decide the correct batch
  /* TODO */
  
  let batch = "";
  if(age>=13 && age<=18){
    batch="Teen Coders Batch";
  }
  else if(age>=19 && age<=25){
    batch="College Coders Batch";

  }
  else if(age>=26&&age<=40){
    batch="Professional Batch";
  }
  else if(age>40){
    batch="Weekend Learners"
  }
  else{
    outputDiv.innerHTML="<p>Sorry, we do not have a batch for you yet.</p>";
    return ;
  }

  // Step 5: Create the result table
  // TODO: Build an HTML string for the table.
  // Example structure:
  // "<table>" +
  //   "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
  //   "<tr><td><strong>Batch</strong></td><td>" + batch + "</td></tr>" +
  // "</table>"
  let table = "<table border='1' cellpadding='8'>" + "<tr><td><strong>Name</strong></td> <td>" + name + "</td></tr>" + "<tr><td>Email<strong></strong></td> <td>" + email + "</td></tr>" + "<tr><td><strong>Age</strong></td> <td>" + age + "</td></tr>" + "<tr><td><strong>Assigned Batch</strong></td> <td>" + batch + "</td></tr>" + "</table>";
  /* TODO */
  
  // Step 6: Display the table on the page to outputDiv using innerHTML instead of getContent
  /* TODO */
  outputDiv.innerHTML=table;


  // Step 7: Clear the form
  // Hint: Use document.getElementById("form").reset()
  /* TODO */
document.getElementById("form").reset()
  // 🔴 Important:
  // The text for batch names must match exactly (e.g. “College Coders Batch”)
  // for the Playwright test cases to pass.
}
