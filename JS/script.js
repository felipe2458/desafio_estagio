const iconMenu = document.getElementById("icon_menu");
const containerMenu = document.getElementById("container_menu");
const addOverlay = document.getElementById("addOverlay");
const inputAddtask = document.getElementById("input_task_name");
const labelInputAddtask = document.getElementById("label_input_task_name");
const form = document.getElementById("form");
const showTasksBtn = document.getElementById("show_tasks");
const registerTasks = document.getElementById("register_tasks");
const pTasks = document.getElementById("p-tasks");
const lisTasksWrapper = document.getElementById("list-tasks-pending-wrapper");
const listTasksFinishedWrapper = document.getElementById("list-tasks-finished-wrapper");

function toggleMenu(){
    let menuActive = iconMenu.innerText === "menu";
    iconMenu.classList.add("toggleMenu");
    setTimeout(() => { iconMenu.innerText = menuActive ? "close" : "menu"; }, 150);
    setTimeout(() => { iconMenu.classList.remove("toggleMenu"); }, 300);
    containerMenu.classList.toggle("show");
    addOverlay.classList.toggle("show");
}

inputAddtask.addEventListener('input', function (e) {
    if(e.target.value.trim().length > 0){
      labelInputAddtask.classList.add("lock");
      return;
    }
    labelInputAddtask.classList.remove("lock");
});

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let taskName = inputAddtask.value.trim();
    if(taskName.length === 0) return;
    let tasks = JSON.parse(localStorage.getItem("tasks_pending")) || [];
    if(tasks.includes(taskName)) return;
    tasks.push(taskName);
    localStorage.setItem("tasks_pending", JSON.stringify(tasks));
    inputAddtask.value = "";
    labelInputAddtask.classList.remove("lock");
    showTasks(false); 
});

function showTasks(toggleMenuFlag = true){
    const tasks = JSON.parse(localStorage.getItem("tasks_pending")) || [];
    const tasksFinished = JSON.parse(localStorage.getItem("tasks_finished")) || [];

    if(toggleMenuFlag){
        showTasksBtn.classList.toggle("showTaks");
        registerTasks.classList.toggle("showTaks");
        pTasks.innerText = showTasksBtn.classList.contains("showTaks") ? "Registre sua nova tarefa" : "Mostrar tarefas";
        toggleMenu();
    }

    lisTasksWrapper.innerHTML = "";
    listTasksFinishedWrapper.innerHTML = "";

    const ol = document.createElement("ol");
    const olFinished = document.createElement("ol");

    lisTasksWrapper.appendChild(ol);
    listTasksFinishedWrapper.appendChild(olFinished);

    function createTaskItem(task, finished){
        const li = document.createElement("li");
        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        checkBox.id = task;
        checkBox.checked = finished;
        li.innerText = task;
        li.appendChild(checkBox);
        (finished ? olFinished : ol).appendChild(li);

        checkBox.addEventListener("change", () => {
            if(finished){
                tasks.push(task);
                tasksFinished.splice(tasksFinished.indexOf(task), 1);
            } else {
                tasks.splice(tasks.indexOf(task), 1);
                tasksFinished.push(task);
            }
            localStorage.setItem("tasks_pending", JSON.stringify(tasks));
            localStorage.setItem("tasks_finished", JSON.stringify(tasksFinished));
            showTasks(false);
        });
    }

    tasks.forEach(task => createTaskItem(task, false));
    tasksFinished.forEach(task => createTaskItem(task, true));
}

showTasks(false);