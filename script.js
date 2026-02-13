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

//===========================================================//

let cat = document.querySelectorAll(".cat");
cat.forEach(cata => {
    cata.addEventListener("click", (e) => {
        cat.forEach(ca => {
            ca.classList.remove("active1");
        })
        cata.classList.add("active1");
        let flowId = e.target.getAttribute("id");
        flowShow(flowId)
    })
})

function flowShow2() {
    let prodarr = []
    for (let i = 1; i < 9; i++) {
        let randomflow = Math.floor(Math.random() * 14)
        let html = `
        <div class="pro" id = "${product[randomflow].id}">
                    <a class = "a">
                        <img src="${product[randomflow].main_image}">
                        </a>
                        <p>${product[randomflow].name}</p>
                        <p>$${product[randomflow].price}</p>
                        </div>
                        `;

        prodarr.push(html)
    }
    let prod = document.getElementById("products");
    prod.innerHTML = prodarr.join("");
    redirect()
}

flowShow2()

function flowShow(flowId) {
    let prodarr = []
    for (let i = 0; i < product.length; i++) {
        if (product[i].category.includes(flowId)) {
            let html = `
            <div class="pro" id = "${product[i].id}">
            <a class = "a">
            <img src="${product[i].main_image}" loding = "lazy">
            </a>
            <p>${product[i].name}</p>
            <p>$${product[i].price}</p>
            </div>
            `;
            
            prodarr.push(html)
            let prod = document.getElementById("products");
            prod.innerHTML = prodarr;
            redirect()
        }
        else if (flowId == "all") {
            flowShow2()
            redirect()
        }
    }
}

function redirect() {
    let anc = document.querySelectorAll(".a");
    anc.forEach(an => {
        an.addEventListener("click", (a) => {
            let id = an.parentElement.getAttribute('id')
            window.location.href = `html/cart.html?id=${id}`;
        })
    })
    
}
