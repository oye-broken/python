function register() {
  // Step 1: Get all input values using document getElementById value;
  // e.g to fetch name document.getElementById("name").value;
  // TODO: Fetch values for name, email, experience, and camera
  // const name = /* TODO */;
  // const email = /* TODO */;
  // const experience = /* TODO */; // Hint: Convert to number
  // const camera = /* TODO */;
const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
let experience=document.getElementById("experience").value;
const camera=document.getElementById("camera").value;
experience=parseInt(experience);
  // Step 2: Clear previous output
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = "";

 // Step 3: Check if experience in empty.
  // TODO : if experience is empty print "Sorry, no experience recieved."
  /* TODO*/
if(!experience){
  outputDiv.innerHTML='<p>"Sorry, no experience recieved."</p>';
}


  // Step 4: Check which group the participant belongs to
  // Groups:
  //   0–1 yrs → Beginner Group
  //   2–4 yrs → Intermediate Group
  //   5–9 yrs → Advanced Group
  //   10+ yrs → Pro Mentors
  // TODO: Use if–else conditions to decide the correct group
  let group = "";
   if(experience>=0 && experience<=1){
    group="Beginner Group";
  }
  else if(experience>=2 && experience<=4){
    group="Intermediate Group";

  }
  else if(experience>=5&&experience<=9){
    group="Advanced Group";
  }
  else if(experience>70){
    group="Pro Mentors"
  }
  else{
    outputDiv.innerHTML="<p>Sorry, you do not have a experience  yet.</p>";
    return ;
  }
  /* TODO */

  // Step 5: Create the result table
  // TODO: Build an HTML string for the table
  // Example structure:
  // "<table>" +
  //   "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
  //   "<tr><td><strong>Name</strong></td><td>" + email + "</td></tr>" +
  //   "<tr><td><strong>Name</strong></td><td>" + experience + "</td></tr>" +
  //   "<tr><td><strong>Assigned Group</strong></td><td>" + group + "</td></tr>" +
  // "</table>"
  let table = "<table>" +
     "<tr><td><strong>Name</strong></td><td>" + name + "</td></tr>" +
     "<tr><td><strong>Email</strong></td><td>" + email + "</td></tr>" +
     "<tr><td><strong>Experience</strong></td><td>" + experience + "</td></tr>" +
     "<tr><td><strong>Assigned Group</strong></td><td>" + group + "</td></tr>" +
   "</table>";
  /* TODO */

  // Step 6: Display the table on the page to outputDiv using innerHTML instead of getContent
  /* TODO */
  outputDiv.innerHTML=table;


  // Step 7: Clear the form
  // Hint: Use document.getElementById("form").reset()
  /* TODO */
document.getElementById("form").reset()
  // 🔴 Important:
  // The text for group names must match exactly (e.g. “Beginner Group”)
  // for the Playwright test cases to pass.
}
