console.log("JS file is linked!");

const cartIcon=document.querySelector(".cart-icon");
const cart=document.querySelector(".cart");
const cartClose=document.querySelector(".cart-close");

cartIcon.addEventListener("click",()=>cart.classList.add("active"));
cartClose.addEventListener("click",()=>cart.classList.remove("active"));

const addCartButtons=document.querySelectorAll(".add-cart");
addCartButtons.forEach(button => {
    button.addEventListener("click", event=> {
        const productBox=event.target.closest(".product-box");
        addToCart(productBox);
    });
});
const cartContent=document.querySelector(".cart-content");
const addToCart=productBox=>{
    const productImgSrc=productBox.querySelector("img").src;
    const productTitle=productBox.querySelector(".product-title").textContent;
    const productPrice=productBox.querySelector(".price").textContent;

    const cartItems=cartContent.querySelectorAll(".cart-product-title");
    for(let item of cartItems){
        if(item.textContent==productTitle){
            alert("This item is already in the cart.");
            return;
        }
    }
    const cartBox=document.createElement("div");
    cartBox.classList.add("cart-box");
    cartBox.innerHTML=`
    <img src="${productImgSrc}" class="cart-img">
                <div class="cart-detail">
                    <h2 class="cart-product-title">${productTitle}</h2>
                    <span class="cart-price">${productPrice}</span>
                    <div class="cart-quantity">
                        <button id="decrement">-</button>
                        <span class="number">1</span>
                        <button id="increment">+</button>
                    </div>
                </div>
                <i class="fa-solid fa-trash-can cart-remove"></i>
                `;
                cartContent.appendChild(cartBox);
                cartBox.querySelector(".cart-remove").addEventListener("click", ()=>{
                    cartBox.remove();
                    updateCartCount(-1);
                    updateTotalPrice();
                });
    cartBox.querySelector(".cart-quantity").addEventListener("click", event=>{
        const numberElement=cartBox.querySelector(".number");
        const decrementButton=cartBox.querySelector("#decrement");
        let quantity=numberElement.textContent;

        if(event.target.id==="decrement" && quantity>1){
            quantity--;
            if(quantity===1){
                decrementButton.style.color="#999";
            }
        } else if(event.target.id==="increment"){
            quantity++;
            decrementButton.style.color="#333";
        }
        numberElement.textContent=quantity;
        updateTotalPrice();
    });
    updateCartCount(1);
    updateTotalPrice();

};
/**price total**/
const updateTotalPrice=()=>{
    const totalPriceElement=document.querySelector(".total-price");
    const cartBoxes=cartContent.querySelectorAll(".cart-box");
    let total=0;
    cartBoxes.forEach(cartBox=>{
    const priceElement=cartBox.querySelector(".cart-price");
    const quantityElement=cartBox.querySelector(".number");
    /**const price=priceElement.textContent.replace("","Taka");**/
    const price = parseFloat(priceElement.textContent.replace('Taka', ''));
    /**const quantity=quantityElement.textContent;**/
    const quantity = parseInt(quantityElement.textContent);
    total+=price*quantity;
});
totalPriceElement.textContent=`${total} Taka`;
};

let cartItemCount=0;
const updateCartCount= change =>{
    const cartItemCountBadge=document.querySelector(".cart-item-count");
    cartItemCount+=change;
    if (cartItemCount>0){
        cartItemCountBadge.style.visibility="visible";
        cartItemCountBadge.textContent=cartItemCount;
    } else{
        cartItemCountBadge.style.visibility="hidden";
        cartItemCountBadge.textContent="";
        
    }
};
const buyNowButton=document.querySelector(".btn-buy");
buyNowButton.addEventListener("click",()=>{
    const cartBoxes=cartContent.querySelectorAll(".cart-box");
    if(cartBoxes.length===0){
        alert("Your cart is empty.Please add items in your cart before buying.");
        return;
    }
    cartBoxes.forEach(cartBox=>cartBox.remove());
    cartItemCount=0;
    updateCartCount(0);
    updateTotalPrice();
    alert("Thank you for your purchase!");
});
let promoApplied = false;
let discount = 0;

document.getElementById("apply-promo").addEventListener("click", function() {
    if (promoApplied) {
        document.getElementById("promo-message").textContent = "Promo code already applied!";
        return;
    }

    const code = document.getElementById("promo-code").value.trim().toLowerCase();
    const totalElement = document.querySelector(".total-price");
    let total = parseFloat(totalElement.textContent.replace(" Taka", ""));

    if (code === "ostad10") {
        discount = 0.1;
        promoApplied = true;
        total = total - (total * discount);
        totalElement.textContent = total + " Taka";
        document.getElementById("promo-message").textContent = " 10% discount applied!";
        document.getElementById("promo-message").style.color = "green";
    } else if (code === "ostad50") {
        discount = 0.5;
        promoApplied = true;
        total = total - (total * discount);
        totalElement.textContent = total + " Taka";
        document.getElementById("promo-message").textContent = " 50% discount applied!";
        document.getElementById("promo-message").style.color = "green";
    } else {
        document.getElementById("promo-message").textContent = "❌ Invalid Promo Code";
        document.getElementById("promo-message").style.color = "red";
    }
});
