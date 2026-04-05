let iznos = 0;

const PRODUCT1_NAME = "NIKE TRENERKA ZA MUŠKARCE";
const PRODUCT1_PRICE = 12990;   
let PRODUCT1_QTY = 1;           

const PRODUCT2_NAME = "NIKE AIR MAX 90 ZA MUŠKARCE";
const PRODUCT2_PRICE = 19490;  
let PRODUCT2_QTY = 2;           

const VAT_RATE = 0.2;           
const CURRENCY = "RSD";
console.log("Trenutni ukupni iznos: " + iznos.toLocaleString("sr-RS") + " " + CURRENCY);        
const USD_PER_EUR = 1.16;

const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];

console.log(typeof PRODUCT1_NAME);   
console.log(typeof PRODUCT1_PRICE);  
console.log(typeof PRODUCT1_QTY);    
console.log(typeof VAT_RATE);      
console.log(typeof CURRENCY);       
console.log(typeof VALID_COUPONS);

function normalizeCoupon(code) {
    return code.trim().toUpperCase();
}

let userInput1 = " save10 ";
let userInput2 = "  Save10";
let userInput3 = "save10  ";

console.log(normalizeCoupon(userInput1));
console.log(normalizeCoupon(userInput2));
console.log(normalizeCoupon(userInput3));

function dodajNaIznos(cena) {
    iznos += cena;
    console.log("Trenutni ukupni iznos: " + iznos.toLocaleString("sr-RS") + " RSD");
}

console.log(typeof normalizeCoupon(userInput1));

const promoForm = document.getElementById("promo-form");

if (promoForm) {
    promoForm.addEventListener("submit", function(e){
        e.preventDefault();   // sprečava refresh
        validateAndNotify();

        const input = document.getElementById("promo-input");
        if (input) {
            console.log(input.value);
        }
    });
}

function login(emailInput, passwordInput) {

    if (emailInput !== undefined && passwordInput !== undefined) {
        return emailInput.trim() === "admin" && passwordInput.trim() === "admin";
    }

    const emailElement = document.getElementById("email");
    const passwordElement = document.getElementById("password");

    if (!emailElement || !passwordElement) return false;

    const email = emailElement.value.trim();
    const password = passwordElement.value.trim();

    return email === "admin" && password === "admin";
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        if (login()) {
            alert("Login uspešan!");
        } else {
            alert("Pogrešan email ili password.");
        }
    });
}

function prikaziIznos() {
    alert("Trenutni ukupni iznos porudžbine je: " + iznos.toLocaleString("sr-RS") + " RSD");
    window.location.href = "checkout.html";
}

function isValidCoupon(code) {
    for (let coupon of VALID_COUPONS) {
        if (coupon === code) {
            return true;
        }
    }
    return false;
}

const COUPON_MESSAGES = {
    "SAVE10": "Vaš kupon donosi 10% popusta.",
    "SAVE15": "Vaš kupon donosi 15% popusta.",
    "FREESHIP": "Vaš kupon donosi besplatnu dostavu."
};

function validateAndNotify() {
    let inputValue = document.getElementById("promo-input").value;
    let normalizedCode = normalizeCoupon(inputValue);
    if (isValidCoupon(normalizedCode)) {
        alert(COUPON_MESSAGES[normalizedCode]);
    } else {
        alert("Uneti kod nije validan.");
    }
}

const allProducts = [
    { name: "NIKE TRENERKA ZA MUŠKARCE (krem donji)", price: 12990, qty: 12 },
    { name: "NIKE DUKS ZA MUŠKARCE (krem gornji)", price: 15490, qty: 4 },
    { name: "NIKE TRENERKA ZA MUŠKARCE (zeleni donji)", price: 12990, qty: 15 },
    { name: "NIKE DUKS ZA MUŠKARCE (zeleni gornji)", price: 15490, qty: 7 },
    { name: "NIKE TRENERKA ZA MUŠKARCE (plavi donji)", price: 12990, qty: 1 },
    { name: "NIKE DUKS ZA MUŠKARCE (plavi gornji)", price: 15490, qty: 2 },
    { name: "NIKE AIR FORCE ZA MUŠKARCE", price: 15490, qty: 1 },
    { name: "NIKE AIR MAX 90 ZA MUŠKARCE", price: 19490, qty: 8 },
    { name: "NIKE PAPUCE ZA MUŠKARCE", price: 6590, qty: 13 },
    { name: "NIKE MAJICA ZA MUŠKARCE (bela)", price: 3290, qty: 11 },
    { name: "NIKE MAJICA ZA MUŠKARCE (zelena)", price: 4490, qty: 9 },
    { name: "NIKE MAJICA ZA MUŠKARCE (siva)", price: 3490, qty: 22 }
];

function calculateTotalValue() {
    let totalValue = 0;

    for (let product of allProducts) {
        totalValue += product.price * product.qty;
    }

    console.log("Ukupna vrednost lagera: " + totalValue.toLocaleString("sr-RS") + " RSD");
}

calculateTotalValue();

const lowStock = allProducts.filter(product => product.qty < 10);

console.log("Proizvodi sa malim lagerom:", lowStock);

function findProductByName(list, searchName) {
    
    const lowerSearch = searchName.toLowerCase();

    for (let product of list) {
        if (product.name.toLowerCase() === lowerSearch) {
            return product;
        }
    }

    return null;
}

console.log(findProductByName(allProducts, "nike air max 90 za muškarce"));
console.log(findProductByName(allProducts, "Nike majica za muškarce (zelena)"))
console.log(findProductByName(allProducts, "nepostojeci proizvod"));


dodajNaIznos(15490);
dodajNaIznos(12990);
dodajNaIznos(6590);


console.log(login("admin", "admin"));      
console.log(login(" admin ", "admin")); 
console.log(login("user", "admin"));       
console.log(login("admin", "1234"));       
console.log(login("", ""));