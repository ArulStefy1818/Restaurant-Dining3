AOS.init({

once:true,

duration:1000

});

// Mobile Menu

const menu=document.querySelector(".mobile-menu");

const open=document.querySelector(".hamburger");

const close=document.querySelector(".close-menu");

open.onclick=()=>{

menu.classList.add("show");

}

close.onclick=()=>{

menu.classList.remove("show");

}

// Hero Videos

const videos=document.querySelectorAll(".bg-video");

let current=0;

setInterval(()=>{

videos[current].classList.remove("active");

current=(current+1)%videos.length;

videos[current].classList.add("active");

},7000);

//==============================
// Active Navigation
//==============================

const navLinks = document.querySelectorAll(".navbar ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

//==============================
// Header Background on Scroll
//==============================

/*=========================================
HEADER SCROLL
=========================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", function(){

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

/*=========================================
MENU FILTER
=========================================*/

const filterBtns=document.querySelectorAll(".filter-btn");

const menuCards=document.querySelectorAll(".menu-card");

filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        // Active Button

        filterBtns.forEach(item=>{

            item.classList.remove("active");

        });

        btn.classList.add("active");

        // Category

        const category=btn.dataset.filter;

        menuCards.forEach(card=>{

            if(category==="all"){

                card.style.display="block";

            }

            else if(card.classList.contains(category)){

                card.style.display="block";

            }

            else{

                card.style.display="none";

            }

        });

    });

});

/*=========================================
ADD TO CART
=========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

document.querySelectorAll(".cart-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        const item={

            name:button.dataset.name,

            price:Number(button.dataset.price),

            image:button.dataset.image

        };

        const existing=cart.find(product=>product.name===item.name);

        if(existing){

            existing.quantity++;

        }

        else{

            item.quantity=1;

            cart.push(item);

        }

        localStorage.setItem("cart",JSON.stringify(cart));

        updateCartCount();

    });

});

function updateCartCount(){

    let total=0;

    cart.forEach(item=>{

        total+=item.quantity;

    });

    const count=document.getElementById("cart-count");

    if(count){

        count.innerText=total;

    }

}

/*=========================================
NOTIFICATION
=========================================*/

function showNotification(product){

    let notify=document.createElement("div");

    notify.className="notification";

    notify.innerHTML=`

        <i class="fa-solid fa-circle-check"></i>

        ${product} added to cart

    `;

    document.body.appendChild(notify);

    setTimeout(()=>{

        notify.classList.add("show");

    },100);

    setTimeout(()=>{

        notify.classList.remove("show");

        setTimeout(()=>{

            notify.remove();

        },500);

    },2500);

}

/*=========================================
RESERVATION FORM VALIDATION
==========================================*/

const reservationForm = document.getElementById("reservationForm");

if(reservationForm){

reservationForm.addEventListener("submit",function(e){

    e.preventDefault();

    const name=this.querySelector('input[type="text"]');
    const phone=this.querySelector('input[type="tel"]');
    const email=this.querySelector('input[type="email"]');
    const date=this.querySelector('input[type="date"]');

    const selects=this.querySelectorAll("select");

    const persons=selects[0];
    const time=selects[1];

    const nameRegex=/^[A-Za-z ]+$/;
    const phoneRegex=/^[0-9]{10}$/;
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /* Name */

    if(name.value.trim()===""){

        alert("Please enter your name.");

        name.focus();

        return;

    }

    if(!nameRegex.test(name.value.trim())){

        alert("Name should contain only alphabets.");

        name.focus();

        return;

    }

    /* Phone */

    if(phone.value.trim()===""){

        alert("Please enter your phone number.");

        phone.focus();

        return;

    }

    if(!phoneRegex.test(phone.value.trim())){

        alert("Phone number must contain exactly 10 digits.");

        phone.focus();

        return;

    }

    /* Email */

    if(email.value.trim()===""){

        alert("Please enter your email address.");

        email.focus();

        return;

    }

    if(!emailRegex.test(email.value.trim())){

        alert("Please enter a valid email address.");

        email.focus();

        return;

    }

    /* Date */

    if(date.value===""){

        alert("Please select a reservation date.");

        date.focus();

        return;

    }

    /* Persons */

    if(persons.selectedIndex===0){

        alert("Please select the number of persons.");

        persons.focus();

        return;

    }

    /* Time */

    if(time.selectedIndex===0){

        alert("Please select a reservation time.");

        time.focus();

        return;

    }

    alert("Reservation checked successfully!");

    /* Clear Form */

    reservationForm.reset();

    /* Redirect */

    window.location.href="404.html";

});

}

//=========================================
// CONTACT FORM VALIDATION
//=========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    // Name Validation

    const nameRegex = /^[A-Za-z ]+$/;

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    if (!nameRegex.test(name)) {

        alert("Name should contain only alphabets.");

        return;

    }

    // Email Validation

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        alert("Please enter your email address.");

        return;

    }

    if (!emailRegex.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    // Phone Validation

    const phoneRegex = /^[0-9]{10}$/;

    if (phone === "") {

        alert("Please enter your phone number.");

        return;

    }

    if (!phoneRegex.test(phone)) {

        alert("Phone number must contain exactly 10 digits.");

        return;

    }

    // Subject Validation

    const subjectRegex = /^[A-Za-z ]+$/;

    if (subject === "") {

        alert("Please enter the subject.");

        return;

    }

    if (!subjectRegex.test(subject)) {

        alert("Subject should contain only alphabets.");

        return;

    }

    // Message Validation

    if (message === "") {

        alert("Please enter your message.");

        return;

    }

    // Success

    alert("Message sent successfully!");

    contactForm.reset();

    window.location.href = "404.html";

});

 