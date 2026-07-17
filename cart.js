AOS.init({

duration:1000,
once:true

});

const cart=JSON.parse(localStorage.getItem("cart")) || [];

const cartItems=document.getElementById("cart-items");

let subtotal=0;

cart.forEach((item,index)=>{

    subtotal+=item.price*item.quantity;

    cartItems.innerHTML+=`

<div class="cart-item">

<div class="product-info">

<img src="${item.image}" class="product-image">

<div>

<h3>${item.name}</h3>

<p>Premium Restaurant Item</p>

</div>

</div>

<div class="price">

₹${item.price}

</div>

<div class="quantity-box">

<button onclick="decrease(${index})">-</button>

<input value="${item.quantity}" readonly>

<button onclick="increase(${index})">+</button>

</div>

<div class="subtotal">

₹${item.price*item.quantity}

</div>

<div>

<button class="remove-item"

onclick="removeItem(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</div>

`;

});

document.getElementById("subtotal").innerHTML="₹"+subtotal;

document.getElementById("discount").innerHTML="₹0";

document.getElementById("grand-total").innerHTML="₹"+subtotal;

function increase(index){

    cart[index].quantity++;

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}

function decrease(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }

    else{

        cart.splice(index,1);

    }

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}