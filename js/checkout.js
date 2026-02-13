let orderDet = document.querySelector(".order-detail");
let comingdata2 = JSON.parse(localStorage.getItem("data"));

let productsArr = [];
let html3 = `<h1>Your order</h1>
<div class="naruto">
            <span>product</span>
            <span>subtotal</span>
        </div>
        <div class="hr"></div>`;
productsArr.push(html3);

let total = 0;
for (let i = 0; i < comingdata2.length; i++) {
    let html = `
    <div class="naruto">
            <span>${comingdata2[i].name} x ${comingdata2[i].numbers}</span>
            <span>$${comingdata2[i].subtotal}</span>
        </div>
        <div class="hr"></div>
    `;
    productsArr.push(html);
    total += comingdata2[i].subtotal;
};

let html1 = `
<div class="naruto">
            <span class="upp">subtotal</span>
            <span>$${total}</span>
        </div>
        <div class="hr"></div>
        <div class="naruto">
            <span class="upp">shipping</span>
            <span>Enter your address to view shipping options.</span>
        </div>
        <div class="hr"></div>
        <div class="naruto">
            <span class="upp">total</span>
            <span>$${total}</span>
        </div>
        <div class="hr"></div>
`;
productsArr.push(html1);
let finalHTML = productsArr.join("");
orderDet.innerHTML = finalHTML;


let radio = document.querySelectorAll(".radio");

radio.forEach(rad => {
    rad.addEventListener("click", (e) => {
        radio.forEach(rad => {
            rad.checked = false;
        });
        e.target.checked = true;
    });
});



let GTS = document.querySelector(".place-order");
let body = document.querySelector("body");
let popup = document.querySelector(".pop-up");
let input = document.querySelectorAll(".input");

function retTF() {
    let truth = false;
    let idarr = Array.from(input);
    let num = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = 0; i < idarr.length; i++) {
        if (idarr[i].hasAttribute("id")) {
            if (idarr[i].value == "") {
                truth = false;
                idarr[i].classList.add("error");
                break;
            }
            else if (idarr[i].getAttribute("id") == "FN" || idarr[i].getAttribute("id") == "LN" || idarr[i].getAttribute("id") == "CR" || idarr[i].getAttribute("id") == "TC" || idarr[i].getAttribute("id") == "ST") {
                if (numIn(idarr[i].value)) {
                    idarr[i].classList.add("error");
                    truth = false;
                    alert("please fill correct information...");
                    break;
                }
                else {
                    idarr[i].classList.remove("error");
                    truth = true;
                    continue;
                }
            }
            else if (idarr[i].getAttribute("id") == "PC") {
                if (idarr[i].value.length < 3 || idarr[i].value.length > 8) {
                    truth = false;
                    idarr[i].classList.add("error");
                    alert("PIN code wrong!!");
                    break;
                }
                else {
                    idarr[i].classList.remove("error")
                    truth = true;
                    continue;
                }
            }
            else if (idarr[i].getAttribute("id") == "PO") {
                if (idarr[i].value.length != 10) {
                    truth = false;
                    idarr[i].classList.add("error");
                    alert("Contact number wrong!!");
                    break;
                }
                else {
                    idarr[i].classList.remove("error");
                    truth = true;
                    continue;
                }
            }
            else if (idarr[i].getAttribute("id") == "EA") {
                if (!idarr[i].value.includes("@gmail.com")) {
                    truth = false;
                    idarr[i].classList.add("error");
                    alert("Email Address wrong!!");
                    break;
                }
                else {
                    idarr[i].classList.remove("error");
                    truth = true;
                    continue;
                }
            }

            else {
                truth = true;
                idarr[i].classList.remove("error");
                continue;
            }
        }
        else{
            continue;
        }
        
    }
    return truth;
}

GTS.addEventListener("click", (e) => {
    let a = retTF();
    if (a) {
        popup.classList.remove("show-popup");
        body.classList.add("overflow");
    }
    else{
        alert("please fill all the fields..")
    }
})


// function check if string has a number or not 

function numIn(str) {
    NumArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    let truth1 = false;
    for (let i = 0; i < NumArr.length; i++) {
        if (str.includes(NumArr[i])) {
            truth1 = true;
            break;
        }
        else {
            truth1 = false;
            continue;
        }
    }
    return truth1;
}

