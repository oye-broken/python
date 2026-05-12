function register() {
  // Step 1: Get all input values using document getElementById value;
  // e.g to fetch name document.getElementById("name").value;
  // TODO: Fetch values for name, age, gender, and daily steps goal
  const name = document.getElementById("name").value;/* TODO */;
  const age =parseInt(document.getElementById("age").value) ; /* TODO */; // Hint: Convert to number
  const gender = document.getElementById("gender");
  const steps = document.getElementById("steps").value;// Hint: Convert to numb
  steps=parseInt(steps);
  // Step 2: Clear previous output
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = "";

  // Step 3: Check if steps in empty
  // TODO : if steps is empty print "No challenge Assigned"
  /* TODO*/
if(steps==null && steps==" "){
  steps.innerHTML="No challenge Assigned";
}

  // Step 4: Determine which challenge category the participant gets
  // Step goal ranges:
  //   Below 5000 → Beginner Challenge
  //   5000–9999 → Active Challenge
  //   10000–14999 → Endurance Challenge
  //   15000+ → Athlete Challenge
  // TODO: Use if–else conditions to decide the correct challenge
  let challenge = "";
  /* TODO */
  if(steps <=5000){
    challenge="Beginner Challenge";
  }
  else if ( steps >=5000 && steps <=9999){
    challenge= "Active Challenge";
  
  }
  else if ( steps >=10000 && steps <= 14999){
    challenge="Endurance Challenge";
  
  }
  else if (steps <15000){
    challenge="Athlete Challenge";

  }

  

  // Step 5: Create the result table
  // TODO: Build an HTML string for the table
  // Example structure:
  // "<table>" +
  //   "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
  //   "<tr><td><strong>Challenge</strong></td><td>" + challenge + "</td></tr>" +
  // "</table>"
  let table = "<table>"+
    "<tr><td><strong>Name</strong></td><td>"+name+"</td></tr>"+
    "<tr><td><strong>Challenge</strong></td><td>"+challenge+"</td></tr>"+
    "</table>";
  /* TODO */

  // Step 6: Display the table on the page to outputDiv using innerHTML instead of getContent
  /* TODO */
outputDiv.innerHTML=table;

  // Step 7: Clear the form
  // Hint: Use document.getElementById("form").reset()
  /* TODO */
  document.getElementById("form").reset();

  // 🔴 Important:
  // The text for challenge names must match exactly (e.g. “Beginner Challenge”)
  // for the Playwright test cases to pass.
}
