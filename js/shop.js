let shopProdArr = [];
for (let j = 1; j < 4; j++) {
    for (let i = 0; i < product.length; i++) {
        let html = `
        <div class="pro" id = "${product[i].id}">
        <a id = "shoppro">
        <img src="../${product[i].main_image}"  class = "click">
        </a>
        <p>${product[i].name}</p>
        <p>$${product[i].price}</p>
        </div>
        `;
        shopProdArr.push(html);
        let prod = document.getElementById("products")
        prod.innerHTML = shopProdArr.join("");
    }
}

let anc = document.querySelectorAll("#shoppro");
anc.forEach(an => {
    an.addEventListener("click", (a) => {
        let id = an.parentElement.getAttribute('id')
        window.location.href = `cart.html?id=${id}`;
    })
})


//========hamburger================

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
