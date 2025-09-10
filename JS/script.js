const iconMenu = document.getElementById("icon_menu");

function toggleMenu(){
    let menuActive = iconMenu.innerText === "menu";

    iconMenu.classList.add("toggleMenu");

    setTimeout(() => {
        iconMenu.innerText = menuActive ? "close" : "menu";
    }, 150);

    setTimeout(() => {
        iconMenu.classList.remove("toggleMenu");
    }, 300);
}