const iconMenu = document.getElementById("icon_menu");
const containerMenu = document.getElementById("container_menu");
const addOverlay = document.getElementById("addOverlay");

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

function showTasks(){
   return;
}