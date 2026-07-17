/*=========================================
TAB SWITCH
=========================================*/

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

function openLogin(){

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

}

function openSignup(){

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

}

loginTab.onclick = openLogin;
signupTab.onclick = openSignup;

showSignup.onclick = function(e){

    e.preventDefault();

    openSignup();

}

showLogin.onclick = function(e){

    e.preventDefault();

    openLogin();

}

/*=========================================
PASSWORD SHOW / HIDE
=========================================*/

document.querySelectorAll(".toggle-password").forEach(icon=>{

    icon.onclick=function(){

        const input=this.previousElementSibling;

        if(input.type==="password"){

            input.type="text";

            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        }

        else{

            input.type="password";

            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    }

});

/*=========================================
CUSTOM DROPDOWN
=========================================*/

document.querySelectorAll(".role-dropdown").forEach(drop=>{

    const btn=drop.querySelector(".dropdown-btn");
    const menu=drop.querySelector(".dropdown-menu");
    const text=drop.querySelector(".selected-role") || drop.querySelector("#selectedRole");
    const hidden=drop.querySelector("input[type='hidden']");

    btn.onclick=function(e){

        e.stopPropagation();

        document.querySelectorAll(".dropdown-menu").forEach(m=>{

            if(m!==menu){

                m.classList.remove("show");

            }

        });

        document.querySelectorAll(".dropdown-btn").forEach(b=>{

            if(b!==btn){

                b.classList.remove("active");

            }

        });

        menu.classList.toggle("show");
        btn.classList.toggle("active");

    };

    menu.querySelectorAll(".dropdown-item").forEach(item=>{

        item.onclick=function(){

            text.innerHTML=this.innerText;

            hidden.value=this.dataset.value;

            menu.classList.remove("show");

            btn.classList.remove("active");

        }

    });

});

document.onclick=function(){

    document.querySelectorAll(".dropdown-menu").forEach(menu=>{

        menu.classList.remove("show");

    });

    document.querySelectorAll(".dropdown-btn").forEach(btn=>{

        btn.classList.remove("active");

    });

}

/*=========================================
VALIDATION
=========================================*/

const emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

const namePattern=/^[A-Za-z ]+$/;

const phonePattern=/^[0-9]\d{9}$/;

/*=========================================
SIGNUP
=========================================*/

signupForm.querySelector("form").onsubmit=function(e){

    e.preventDefault();

    const name=this.querySelector("input[type='text']").value.trim();

    const email=this.querySelector("input[type='email']").value.trim();

    const phone=this.querySelector("input[type='tel']").value.trim();

    const password=document.getElementById("signupPassword").value;

    const confirm=document.getElementById("confirmPassword").value;

    const role=this.querySelector(".role-value").value;

    const terms=this.querySelector(".terms input").checked;

    if(name===""){

        alert("Enter your name");

        return;

    }

    if(!namePattern.test(name)){

        alert("Name should contain only alphabets");

        return;

    }

    if(email===""){

        alert("Enter your email");

        return;

    }

    if(!emailPattern.test(email)){

        alert("Enter valid email address");

        return;

    }

    if(phone===""){

        alert("Enter phone number");

        return;

    }

    if(!phonePattern.test(phone)){

        alert("Phone number should be 10 digits");

        return;

    }

    if(role===""){

        alert("Please select role");

        return;

    }

    if(password.length<6){

        alert("Password should be minimum 6 characters");

        return;

    }

    if(password!==confirm){

        alert("Password and Confirm Password do not match");

        return;

    }

    if(!terms){

        alert("Please accept Terms & Conditions");

        return;

    }

    localStorage.setItem("userName",name);

    localStorage.setItem("userEmail",email);

    localStorage.setItem("userRole",role);

    localStorage.setItem("userPassword",password);

    alert("Account Created Successfully");

    openLogin();

}

/*=========================================
LOGIN
=========================================*/

loginForm.querySelector("form").onsubmit=function(e){

    e.preventDefault();

    const email=this.querySelector("input[type='email']").value.trim();

    const password=document.getElementById("loginPassword").value;

    const role=this.querySelector("#role").value;

    if(email===""){

        alert("Enter Email Address");

        return;

    }

    if(!emailPattern.test(email)){

        alert("Enter valid Email Address");

        return;

    }

    if(role===""){

        alert("Please Select Role");

        return;

    }

    if(password.length<6){

        alert("Password should be minimum 6 characters");

        return;

    }

    /* Save Login Details */

localStorage.setItem("userEmail", email);

localStorage.setItem("userRole", role);

localStorage.setItem("loginEmail", email);

localStorage.setItem("loginRole", role);

/* Redirect */

if(role === "admin"){

    window.location.href = "admin.html";

}

else if(role === "customer"){

    window.location.href = "customer.html";

}

}