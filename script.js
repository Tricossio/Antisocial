// ======================
// HERO SLIDER
// ======================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;

function showSlide(index){

slides.forEach(slide=>{
slide.classList.remove("active");
});

dots.forEach(dot=>{
dot.classList.remove("active-dot");
});

slides[index].classList.add("active");
dots[index].classList.add("active-dot");

}

function nextSlide(){

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

showSlide(currentSlide);

}

function prevSlide(){

currentSlide--;

if(currentSlide < 0){
currentSlide = slides.length - 1;
}

showSlide(currentSlide);

}

if(nextBtn){
nextBtn.addEventListener("click", nextSlide);
}

if(prevBtn){
prevBtn.addEventListener("click", prevSlide);
}

setInterval(nextSlide,5000);

// ======================
// MODO OSCURO
// ======================

const themeToggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "dark"){

document.body.classList.add("dark");

if(themeToggle){
themeToggle.checked = true;
}

}

if(themeToggle){

themeToggle.addEventListener("change",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

}else{

localStorage.setItem("theme","light");

}

});

}

// ======================
// CARRITO
// ======================

let cart = [];

function addToCart(name,price){

const existingProduct = cart.find(
item => item.name === name
);

if(existingProduct){

existingProduct.quantity++;

}else{

cart.push({
name:name,
price:price,
quantity:1
});

}

renderCart();

}

// ======================
// RENDER CARRITO
// ======================

function renderCart(){

const cartItems =
document.getElementById("cart-items");

const cartTotal =
document.getElementById("cart-total");

const cartCount =
document.getElementById("cart-count");

if(!cartItems) return;

cartItems.innerHTML = "";

let total = 0;
let quantityTotal = 0;

cart.forEach((item,index)=>{

total += item.price * item.quantity;

quantityTotal += item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<strong>${item.name}</strong>

<br>

${item.price} Bs

</div>

<div>

<button
class="qty-btn"
onclick="decreaseQty(${index})">
-
</button>

${item.quantity}

<button
class="qty-btn"
onclick="increaseQty(${index})">
+
</button>

</div>

</div>

`;

});

cartTotal.textContent = total;
cartCount.textContent = quantityTotal;

}

// ======================
// AUMENTAR
// ======================

function increaseQty(index){

cart[index].quantity++;

renderCart();

}

// ======================
// DISMINUIR
// ======================

function decreaseQty(index){

cart[index].quantity--;

if(cart[index].quantity <= 0){

cart.splice(index,1);

}

renderCart();

}

// ======================
// VACIAR CARRITO
// ======================

const clearCartBtn =
document.getElementById("clear-cart");

if(clearCartBtn){

clearCartBtn.addEventListener("click",()=>{

cart = [];

renderCart();

});

}

// ======================
// INICIALIZAR
// ======================

renderCart();