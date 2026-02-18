/*
  Loop Challenge
*/

let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
let myEmployees = ["Amgad", "Samah", "Ameer", "Omar", "Othman", "Amany", "Samia", "Anwar"];
myAdmins.splice(myAdmins.indexOf("Stop"), myAdmins.length - myAdmins.indexOf("Stop"))
document.write(`<div>We Have ${myAdmins.length} Admins</div>`);
console.log()
for (let i = 0; i < myAdmins.length; i++) {
  document.write(`<hr>
                  <div id="${i}">
                    "The Admin For Team ${i + 1} Is ${myAdmins[i]}"
                    <h3>Team Members:</h3>
                  </div>`)
  let x = 0, counter = 1;
  let pos = document.getElementById(`${i}`)
  while (true) {
    if(myEmployees[x][0] === myAdmins[i][0]){
      let p = document.createElement('p')
      pos.appendChild(p)
      p.textContent = `- ${counter} ${myEmployees[x]}`
      counter++;
    }
    x++;
    if(x === myEmployees.length){break}
  }
}