const menu = document.querySelector(".menu");
const menuBar = document.querySelector("#menu-bar");
const cross = document.querySelector(".cut");

menu.addEventListener('click', () => {
    menuBar.style.display = "block";
    menuBar.style.right = "0px"
})

cross.addEventListener('click', () => {
    menuBar.style.display = "none";
    menuBar.style.right = "-250px"
})
