function showMessage() {
    alert("🔥 You clicked the button! You're learning JavaScript!");
}
function greetUser() {
    let name = document.getElementById("username").value;
    document.getElementById("greeting").innerText = "Hello, " + name + "! Welcome to my website 🎉";
}
function toggleTheme() {
    let body = document.body;
    
    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
    }
}
function addTask() {
    let taskText = document.getElementById("taskInput").value;

    if (taskText === "") return;

    let li = document.createElement("li");
    li.innerText = taskText;

    li.onclick = function () {
        li.style.textDecoration = "line-through";
    };

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}
