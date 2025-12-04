let students = [
  { name: "Ali", roll: "101", class: "10th" }, 
  { name: "Faizan", roll: "102", class: "10th" },
  { name: "Hamza", roll: "103", class: "10th" }, 
  { name: "Usman", roll: "104", class: "10th" },
  { name: "Asad", roll: "105", class: "10th" }, 
  { name: "Ahsan", roll: "106", class: "10th" },
  { name: "Bilal", roll: "107", class: "10th" }, 
  { name: "Danish", roll: "108", class: "10th" },
  { name: "Hammad", roll: "109", class: "10th" }, 
  { name: "Hassan", roll: "110", class: "10th" },
  { name: "Furqan", roll: "111", class: "10th" }, 
  { name: "Saad", roll: "112", class: "10th" },
  { name: "Adeel", roll: "113", class: "10th" }, 
  { name: "Rehan", roll: "114", class: "10th" },
  { name: "Taha", roll: "115", class: "10th" }, 
  { name: "Talha", roll: "116", class: "10th" },
  { name: "Ahmed", roll: "117", class: "10th" }, 
  { name: "Zain", roll: "118", class: "10th" },
  { name: "Shahzaib", roll: "119", class: "10th" }, 
  { name: "Sufyan", roll: "120", class: "10th" }
];

window.addEventListener("load", ()=>{
  if(localStorage.getItem("isLoggedIn") === "true"){
    document.getElementById("login-screen").remove();
    document.getElementById("dashboard").style.display="block";
    document.body.style.overflow="auto";
    updateLists();
    displayAllStudents();
  }
});

document.getElementById("btnLogin").addEventListener("click", () => {
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();
  if(user==="faizan" && pass==="1234"){
    localStorage.setItem("isLoggedIn", "true");
    document.getElementById("login-screen").remove();
    document.getElementById("dashboard").style.display="block";
    document.body.style.overflow="auto";

    Swal.fire({
      icon:'success',
      title:'Login Successful',
      text:'Welcome Admin',
      confirmButtonText:'OK'
    }).then(()=>{ updateLists(); displayAllStudents(); });
  } else {
    Swal.fire({
      icon:'error',
      title:'Login Failed',
      text:'Incorrect username or password',
      confirmButtonText:'OK'
    });
  }
});

document.querySelectorAll(".sidebar a").forEach(link=>{
  link.addEventListener("click", e=>{
    let page = e.target.getAttribute("data-page");
    if(page==="logout"){
      localStorage.removeItem("isLoggedIn");
      location.reload();
      return;
    }
    document.querySelectorAll(".page").forEach(p=>p.style.display="none");
    document.getElementById(page).style.display="block";
    updateLists();
    if(page==="students") displayAllStudents();
  });
});

function displayAllStudents(){
  let html="<h4>All Students</h4><ul class='list-group mt-3'>";
  students.forEach(s=>{
    html+=`<li class='list-group-item'>${s.roll} - ${s.name} (${s.class})</li>`;
  });
  html+="</ul>";
  document.getElementById("student-result").innerHTML=html;
}

let selectedStudent=null;
document.getElementById("search-input").addEventListener("keyup", ()=>{
  let value=document.getElementById("search-input").value.toLowerCase();
  if(value===""){ displayAllStudents(); return; }
  selectedStudent=students.find(s=>s.name.toLowerCase().includes(value) || s.roll.includes(value));
  if(!selectedStudent){ document.getElementById("student-result").innerHTML="<p>No student found</p>"; return; }

  document.getElementById("student-result").innerHTML=`
    <div class="card p-3">
      <h4>${selectedStudent.name}</h4>
      <p>Roll: ${selectedStudent.roll}</p>
      <p>Class: ${selectedStudent.class}</p>
      <div class="mt-2">
        <button id="btnPresent" class="btn btn-success me-2">Present</button>
        <button id="btnAbsent" class="btn btn-danger me-2">Absent</button>
        <button id="btnLeave" class="btn btn-warning">Leave</button>
      </div>
    </div>`;
  attachButtons();
});

function attachButtons(){
  document.getElementById("btnPresent").addEventListener("click", ()=>markAttendance(selectedStudent.roll,"Present"));
  document.getElementById("btnAbsent").addEventListener("click", ()=>markAttendance(selectedStudent.roll,"Absent"));
  document.getElementById("btnLeave").addEventListener("click", ()=>markAttendance(selectedStudent.roll,"Leave"));
}

function markAttendance(roll,status){
  let today=new Date().toISOString().split("T")[0];
  let data=JSON.parse(localStorage.getItem("attendance"))||{};
  if(!data[today]) data[today]={};
  data[today][roll]=status;
  localStorage.setItem("attendance",JSON.stringify(data));

  Swal.fire({
    icon:'success',
    title:'Saved!',
    text:`${status} marked for roll ${roll}`,
    confirmButtonText:'OK'
  }).then(()=>{ updateLists(); });
}

function updateLists(){
  let today=new Date().toISOString().split("T")[0];
  let data=JSON.parse(localStorage.getItem("attendance"))||{};
  let att=data[today]||{};

  ["present","absent","leave"].forEach(cat=>document.getElementById(`${cat}-list`).innerHTML="");

  students.forEach(s=>{
    let stat=att[s.roll];
    if(stat==="Present") document.getElementById("present-list").innerHTML+=`<li class="list-group-item">${s.name}</li>`;
    if(stat==="Absent") document.getElementById("absent-list").innerHTML+=`<li class="list-group-item">${s.name}</li>`;
    if(stat==="Leave") document.getElementById("leave-list").innerHTML+=`<li class="list-group-item">${s.name}</li>`;
  });
}

document.getElementById("btnHistory").addEventListener("click", ()=>{
  let name=document.getElementById("history-name").value.trim().toLowerCase();
  let student=students.find(s=>s.name.toLowerCase()===name);
  if(!student){ document.getElementById("history-result").innerHTML="<p>Student not found!</p>"; return; }
  let data=JSON.parse(localStorage.getItem("attendance"))||{};
  let html=`<h4>Attendance History of ${student.name}</h4>`;
  for(let date in data){
    if(data[date][student.roll]){
      html+=`<p><strong>${date}:</strong> ${data[date][student.roll]}</p>`;
    }
  }
  document.getElementById("history-result").innerHTML=html;
});
