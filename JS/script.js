const iconMenu = document.getElementById("icon_menu");
const containerMenu = document.getElementById("container_menu");
const addOverlay = document.getElementById("addOverlay");
const inputAddtask = document.getElementById("input_task_name");
const labelInputAddtask = document.getElementById("label_input_task_name");
const form = document.getElementById("form");

function toggleMenu(){
    let menuActive = iconMenu.innerText === "menu";

    iconMenu.classList.add("toggleMenu");

    setTimeout(() => {
        iconMenu.innerText = menuActive ? "close" : "menu";
    }, 150);

    setTimeout(() => {
        iconMenu.classList.remove("toggleMenu");
    }, 300);

    containerMenu.classList.toggle("show");
    addOverlay.classList.toggle("show");
}

inputAddtask.addEventListener('input', function (e) {
    if(e.target.value.trim().length > 0){
      labelInputAddtask.classList.add("lock");
      return;
    }

    labelInputAddtask.classList.remove("lock");

    e.target.value = "";
});

form.addEventListener('submit', function (e) {
    let taskName = inputAddtask.value.trim();

    if(taskName.length === 0){
        e.preventDefault();
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if(tasks.includes(taskName)){
        e.preventDefault();
        return;
    }

    tasks.push(taskName);

    localStorage.setItem("tasks", JSON.stringify(tasks));
});

function showTasks(){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const showTasks = document.getElementById("show_tasks");
    const registerTasks = document.getElementById("register_tasks");
    const pTasks = document.getElementById("p-tasks");

    showTasks.classList.toggle("showTaks");
    registerTasks.classList.toggle("showTaks");

    pTasks.innerText = showTasks.classList.contains("showTaks") ? "Registre sua nova tarefa" : "Mostrar tarefas";

    toggleMenu();

    const lisTasksWrapper = document.getElementById("list-tasks-wrapper");

    lisTasksWrapper.innerHTML = "";

    const ol = document.createElement("ol");

    lisTasksWrapper.appendChild(ol);

    for(let i = 0; i < tasks.length; i++){
        const li = document.createElement("li");
        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        li.innerText = tasks[i];
        li.appendChild(checkBox);
        ol.appendChild(li);
    }
}