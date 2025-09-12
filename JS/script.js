const iconMenu = document.getElementById("icon_menu");
const containerMenu = document.getElementById("container_menu");
const addOverlay = document.getElementById("addOverlay");
const inputAddtask = document.getElementById("input_task_name");
const labelInputAddtask = document.getElementById("label_input_task_name");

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

function showTasks(){
   return;
}