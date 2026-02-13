const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (id) {
    set(id);
}

// generating cart page from shop page or from home page clicks 

function set(id) {
    let html = `
    <div class="more-img">
    <img src="../${product[id - 1].images[0]}" class = "img">
        <img src="../${product[id - 1].images[1]}" class = "img">
        <img src="../${product[id - 1].images[2]}" class = "img">
        <img src="../${product[id - 1].images[3]}" class = "img">
        </div>
        <img src="../${product[id - 1].main_image}" class = "main-img">
        `;
    let pi = document.querySelector(".product-imgs");
    pi.innerHTML = html;
    let head = document.querySelector("h1");
    head.innerText = `${product[id - 1].name}`
    let price = document.querySelector("#rokda");
    price.innerText = `$${product[id - 1].price}`;
    let sku = document.querySelector("#sku");
    let skuhtml = `
    <span>SKU: </span>${product[id - 1].sku}
    `;
    sku.innerHTML = skuhtml;
    let cago = document.querySelector("#cago");
    let cagohtml = `
    <span>Categories: </span>${product[id - 1].category[0]}, ${product[id - 1].category[1]}
    `;
    cago.innerHTML = cagohtml;

}

// changing additional information 

let sec = document.querySelectorAll(".op");
let sec_text = document.querySelector(".sec-text");
let additi = document.querySelector(".additi");
let reviews = document.querySelector(".reviews")
sec.forEach(sect => {
    sect.addEventListener("click", (e) => {
        sec.forEach(se => {
            se.classList.remove("opened")
        })
        e.target.classList.add("opened")
        let id = e.target.getAttribute("id");

        if (id == "des") {
            sec_text.classList.remove("display");
            additi.classList.add("display");
            reviews.classList.add("display");
        }
        else if (id == "add") {
            additi.classList.remove("display");
            sec_text.classList.add("display");
            reviews.classList.add("display");
        }
        else {
            reviews.classList.remove("display");
            additi.classList.add("display");
            sec_text.classList.add("display");
        }
    })
})


// generate related products 

let randomProCont = document.querySelector("#products")
let randomProArr = [];
for (let i = 1; i < 5; i++) {
    let randomId = Math.floor(Math.random() * 14);
    let html = `
    <div class="pro" id = "${product[randomId].id}">
    <a class = "s-a">
    <img src="../${product[randomId].main_image}">
    </a>
    <p>${product[randomId].name}</p>
    <p>$${product[randomId].price}</p>
    </div>
    `;
    randomProArr.push(html);
}
randomProCont.innerHTML = randomProArr.join("");

// redirecting to a cart page when click on related products 

let anc = document.querySelectorAll(".s-a");
anc.forEach(an => {
    an.addEventListener("click", (a) => {
        let id = an.parentElement.getAttribute('id')
        window.location.href = `../html/cart.html?id=${id}`;
    })
})

// change images 

let image = document.querySelectorAll(".img");
let mainImg = document.querySelector(".main-img");

image.forEach(img => {
    img.addEventListener("click", (e) => {
        mainImg.src = e.target.src;
    })
})


// adding in cart button animation

let cartaddbtn = document.querySelector(".addingPro");
let quty = document.querySelector(".quty")
cartaddbtn.addEventListener("click", (e) => {
    setTimeout(() => {
        e.target.innerHTML = "adding...."
        setTimeout(() => {
            e.target.innerHTML = "added succesfully!"
            let quantity = 0;
            if (quty.value == "") {
                quantity = 1
            }
            else {
                quantity = Number(quty.value);
            }
            let subtotal = product[id - 1].price * quantity;
            createProCard(product[id - 1].id, product[id - 1].main_image, product[id - 1].name, product[id - 1].price, quantity, subtotal);
            setTimeout(() => {
                e.target.innerHTML = "Go to cart"
                setTimeout(() => {
                    e.target.innerHTML = "add to cart"

                }, 2000)
            }, 1000)
        }, 1000)
    }, 500)
})

// adding product in cart 


let createdProarr = JSON.parse(localStorage.getItem("data")) || [];
function createProCard(id, img, name, price, numbers, subtotal) {
    let prodata = {
        id,
        img,
        name,
        price,
        numbers,
        subtotal
    }

    createdProarr.push(prodata);
    localStorage.setItem("data", JSON.stringify(createdProarr));
}

let navbar = document.querySelector("#header")
window.addEventListener("scroll", () => {
    let scroll  = window.scrollY;
    if(scroll > 70) {
        navbar.classList.add("scrolled")
    }
    else{
        navbar.classList.remove("scrolled")
    }
    
})
