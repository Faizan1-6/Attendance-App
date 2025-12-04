let students = [
  { name: "Ali", roll: "101" }, 
  { name: "Faizan", roll: "102" },
  { name: "Hamza", roll: "103" }, 
  { name: "Usman", roll: "104" },
  { name: "Asad", roll: "105" }, 
  { name: "Ahsan", roll: "106" },
  { name: "Bilal", roll: "107" }, 
  { name: "Danish", roll: "108" },
  { name: "Hammad", roll: "109" }, 
  { name: "Hassan", roll: "110" },
  { name: "Furqan", roll: "111" }, 
  { name: "Saad", roll: "112" },
  { name: "Adeel", roll: "113" }, 
  { name: "Rehan", roll: "114" },
  { name: "Taha", roll: "115" }, 
  { name: "Talha", roll: "116" },
  { name: "Ahmed", roll: "117" }, 
  { name: "Zain", roll: "118" },
  { name: "Shahzaib", roll: "119" }, 
  { name: "Sufyan", roll: "120" }
];

let btnLogin = document.getElementById("btnLogin");
btnLogin.onclick = function() {
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();
  if(user === "faizan" && pass === "1234"){
    localStorage.setItem("isLoggedIn", "true");
    showDashboard("Login Successful", "Welcome Admin");
  } else {
    Swal.fire({icon:'error', title:'Login Failed', text:'Incorrect username or password', confirmButtonText:'OK'});
  }
};

function showDashboard(title, text){
  let loginScreen = document.getElementById("login-screen");
  let dashboard = document.getElementById("dashboard");
  loginScreen.style.display = "none";
  dashboard.style.display = "block";

  Swal.fire({icon:'success', title:title, text:text, confirmButtonText:'OK'})
       .then(() => {
         updateAttendanceLists();
         displayStudents();
       });
}

window.onload = function(){
  if(localStorage.getItem("isLoggedIn") === "true"){
    showDashboard("Already Logged In", "Welcome Back");
  }
};

function displayStudents(filter){
  let result = document.getElementById("student-result");
  let html = "<h4>Students</h4><ul>";
  let found = false;
  
  for(let i=0; i<students.length; i++){
    let s = students[i];
    if(!filter || s.name.toLowerCase().indexOf(filter) != -1 || s.roll.indexOf(filter) != -1){
      found = true;
      if(filter && filter.length > 0){
        html = "<div><h4>" + s.name + "</h4>" +
               "<p>Roll: " + s.roll + "</p>" +
               "<button onclick=\"markAttendance('" + s.roll + "','Present')\">Present</button> " +
               "<button onclick=\"markAttendance('" + s.roll + "','Absent')\">Absent</button> " +
               "<button onclick=\"markAttendance('" + s.roll + "','Leave')\">Leave</button>" +
               "</div>";
        break;
      }
      html += "<li>" + s.roll + " - " + s.name + "</li>";
    }
  }
  
  if(!found) html = "<p>No student found</p>";
  html += "</ul>";
  result.innerHTML = html;
}

let searchInput = document.getElementById("search-input");
searchInput.onkeyup = function(){
  let val = searchInput.value.trim().toLowerCase();
  displayStudents(val);
};

function markAttendance(roll, status){
  let date = new Date();
  let today = date.getFullYear() + "-" + (date.getMonth()+1) + "-" + date.getDate();

  let data = localStorage.getItem("attendance");
  if(!data) data = "{}";
  data = JSON.parse(data);
  
  if(!data[today]) data[today] = {};
  data[today][roll] = status;
  
  localStorage.setItem("attendance", JSON.stringify(data));

  Swal.fire({
    icon:'success',
    title:'Saved!',
    text: status + " marked for roll " + roll,
    confirmButtonText:'OK'
  }).then(updateAttendanceLists);
}

function updateAttendanceLists(){
  let date = new Date();
  let today = date.getFullYear() + "-" + (date.getMonth()+1) + "-" + date.getDate();

  let data = localStorage.getItem("attendance");
  if(!data) data = "{}";
  data = JSON.parse(data);
  
  let att = data[today] || {};
  
  let categories = ["present","absent","leave"];
  for(let i=0; i<categories.length; i++){
    document.getElementById(categories[i] + "-list").innerHTML = "";
  }
  
  for(let i=0; i<students.length; i++){
    let s = students[i];
    if(att[s.roll]){
      let cat = att[s.roll].toLowerCase();
      document.getElementById(cat + "-list").innerHTML += "<li>" + s.name + "</li>";
    }
  }
}

document.getElementById("btnHistory").onclick = function(){
  let name = document.getElementById("history-name").value.trim().toLowerCase();
  let student = null;
  for(let i=0; i<students.length; i++){
    if(students[i].name.toLowerCase() === name){
      student = students[i];
      break;
    }
  }
  if(!student) return document.getElementById("history-result").innerHTML = "<p>Student not found!</p>";

  let data = localStorage.getItem("attendance");
  if(!data) data = "{}";
  data = JSON.parse(data);

  let html = "<h4>Attendance History of " + student.name + "</h4>";
  for(let date in data){
    if(data[date][student.roll]) html += "<p><strong>" + date + ":</strong> " + data[date][student.roll] + "</p>";
  }
  document.getElementById("history-result").innerHTML = html;
};
