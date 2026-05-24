let tasks = [];

function addTask() {
let input = document.getElementById("taskInput");
if(input.value === "") return;

tasks.push({text: input.value, completed: false});
input.value = "";
render();
}

function render(filter = "all") {
let list = document.getElementById("taskList");
list.innerHTML = "";

let active = 0;

tasks.forEach((t,i) => {

if(!t.completed) active++;

if(filter === "active" && t.completed) return;
if(filter === "completed" && !t.completed) return;

let li = document.createElement("li");
li.className = t.completed ? "completed" : "";

li.innerHTML = `
<span onclick="toggle(${i})">${t.text}</span>
<div>
<button onclick="edit(${i})">Edytuj</button>
<button onclick="del(${i})">Usuń</button>
</div>
`;

list.appendChild(li);
});

document.getElementById("counter").innerText = active;
}

function toggle(i){
tasks[i].completed = !tasks[i].completed;
render();
}

function del(i){
tasks.splice(i,1);
render();
}

function edit(i){
let v = prompt("Nowa nazwa", tasks[i].text);
if(v) tasks[i].text = v;
render();
}

function filterTasks(type){
render(type);
}

function searchTasks(){
let val = document.getElementById("searchInput").value.toLowerCase();
document.querySelectorAll("li").forEach(li=>{
li.style.display = li.innerText.toLowerCase().includes(val) ? "" : "none";
});
}

render();