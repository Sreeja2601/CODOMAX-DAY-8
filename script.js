const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.textContent="☀️ Light Mode";
    }else{
        themeBtn.textContent="🌙 Dark Mode";
    }
});

const projects=[
    "Portfolio Website",
    "Student Management System",
    "Calculator using JavaScript"
];

const projectList=document.getElementById("projectList");

projects.forEach(project=>{
    const div=document.createElement("div");
    div.className="project-card";
    div.innerHTML=`<h3>${project}</h3>
    <p>This project was built using HTML, CSS and JavaScript.</p>`;
    projectList.appendChild(div);
});

document.getElementById("contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});