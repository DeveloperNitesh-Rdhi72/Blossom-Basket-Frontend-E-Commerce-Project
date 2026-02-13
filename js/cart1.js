let appendPro = document.querySelector(".appendPro");
let comingdata = JSON.parse(localStorage.getItem("data"))
let cartstyle = [];
if (comingdata) {
    for (let i = 0; i < comingdata.length; i++) {
        let html = `
    <div class="pr-inf" id = "${i}">
                <div class="img2prnm-primrp">
                    <div class="img2prnm">
                        <img src="../home-img/cut.png" class="delcut">
                        <div class="img-prnm">
                            <img src="../${comingdata[i].img}" alt="">
                            <div class="prnm">${comingdata[i].name}</div>
                        </div>
                    </div>
                    <div class="primrp">$${comingdata[i].price}</div>
                </div>
                <div class="pri-sbtl">
                    <input type="number" class = "qunu" value = "${comingdata[i].numbers}" min = "1" max = "100">
                    <div class="subtol">$${comingdata[i].subtotal}</div>
                </div>
            </div>
            <div class="hr"></div>
    `;
        cartstyle.push(html)

    }
}

appendPro.innerHTML = cartstyle.join("");

let qunu = document.querySelectorAll(".qunu");
let upCT = document.querySelector(".up-ct");

upCT.addEventListener("click", (e) => {
    let i = 0;
    qunu.forEach(qun => {
        comingdata[i].numbers = Number(qun.value);
        comingdata[i].subtotal = comingdata[i].numbers * comingdata[i].price;
        i++;
    })
    comingdata = localStorage.setItem("data", JSON.stringify(comingdata))
    location.reload()
})



let delcut = document.querySelectorAll(".delcut");
delcut.forEach(del => {
    del.addEventListener("click", (e) => {
        let proId = e.target.parentElement.parentElement.parentElement.getAttribute("id");

        let comingdata1 = []
        for (let j = 0; j < comingdata.length; j++) {
            if (comingdata.indexOf(comingdata[j]) == proId) {
                continue;
            }
            else {
                comingdata1.push(comingdata[j])
            }
        }
        comingdata = localStorage.setItem("data", JSON.stringify(comingdata1));
        location.reload()
    })
})

let totalRokda = document.querySelectorAll(".total-rokda");
totalRokda.forEach(rokda => {
    let TotRokda = 0;
    if (comingdata){

        for (let n = 0; n < comingdata.length; n++) {
            TotRokda += comingdata[n].subtotal;
        }
        rokda.innerHTML = "$" + TotRokda;
    }
})

let empty = document.querySelector(".cart-item1");
let but = document.querySelector(".but");
let cartItem2 = document.querySelector(".cart-item2");
let cupUP = document.querySelector(".cup-up");

if(comingdata){

    if (comingdata.length === 0) {
        cartItem2.classList.add("hide");
        cupUP.classList.add("hide");
        
        empty.classList.remove("hide");
        but.classList.remove("hide");
        
        
    }
    else {
        cartItem2.classList.remove("hide");
        cupUP.classList.remove("hide");
        
        empty.classList.add("hide");
        but.classList.add("hide");
        
    }
    
}