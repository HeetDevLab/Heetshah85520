function openMenu(){
  document.getElementById("mobileMenu").style.right = "0";
}

function closeMenu(){
  document.getElementById("mobileMenu").style.right = "-100%";
}

let cart = 0;

/* Add To Cart */
function addToCart(){

  cart++;

  document.getElementById("cart-count").innerText = cart;
  document.getElementById("cart-count-dekstop").innerText = cart;
  alert("Product Added To Cart 🛒");

}
/* AUTO SLIDER */

let slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(){

  slides.forEach((slide)=>{
    slide.classList.remove("active");
  });

  slides[currentSlide].classList.add("active");

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

}

setInterval(showSlide,3000);

/* DYNAMIC PRODUCT POPUP */

function openProduct(img,title,price,desc,page){

  document.getElementById("productPopup").style.display = "flex";

  document.getElementById("popup-img").src = img;

  document.getElementById("popup-title").innerText = title;

  document.getElementById("popup-price").innerText = price;

  document.getElementById("popup-desc").innerText = desc;
  
currentProduct = {
  page: page
}
}
function goToPage(){

  window.location.href =
  currentProduct.page;

}
function closeProduct(){

  document.getElementById("productPopup").style.display = "none";

}
/* COLLECTION PAGE */

function openCollection(type){

  document.getElementById("collectionPage")
  .style.display = "block";

  if(type == "men"){

    document.getElementById("collectionTitle")
    .innerText = "Men Collection";

  }

}

function closeCollection(){

  document.getElementById("collectionPage")
  .style.display = "none";

}