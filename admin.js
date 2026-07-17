/*=========================================
DISPLAY LOGGED IN EMAIL
=========================================*/

const adminEmail = document.getElementById("adminEmail");

const storedEmail = localStorage.getItem("userEmail");

if (storedEmail) {

    adminEmail.textContent = storedEmail;

} else {

    adminEmail.textContent = "admin@gmail.com";

}


/*=========================================
SIDEBAR TOGGLE
=========================================*/

/*=========================================
SIDEBAR OPEN & CLOSE
=========================================*/

const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("sidebar");

const closeSidebar = document.getElementById("closeSidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.add("show");

});

closeSidebar.addEventListener("click", () => {

    sidebar.classList.remove("show");

});
/*=========================================
CLICK OUTSIDE CLOSE MENU
=========================================*/

document.addEventListener("click", function(e){

    if(window.innerWidth <= 992){

        if(!sidebar.contains(e.target) &&
           !menuBtn.contains(e.target)){

            sidebar.classList.remove("show");

        }

    }

});


/*=========================================
ACTIVE MENU
=========================================*/

const menuLinks = document.querySelectorAll(".menu li");

menuLinks.forEach(item=>{

    item.addEventListener("click",function(){

        menuLinks.forEach(li=>{

            li.classList.remove("active");

        });

        this.classList.add("active");

    });

});


/*=========================================
LOGOUT
=========================================*/

const logoutBtn = document.querySelector(".menu li:last-child a");

logoutBtn.addEventListener("click",function(){

    localStorage.removeItem("userEmail");

});


/*=========================================
WELCOME BUTTON
=========================================*/

const reportBtn = document.querySelector(".welcome-content button");

if(reportBtn){

    reportBtn.addEventListener("click",function(){

        document.querySelector(".chart-section")
        .scrollIntoView({

            behavior:"smooth"

        });

    });

}


/*=========================================
CHART JS
=========================================*/

const ctx = document.getElementById("salesChart");


if(ctx){

new Chart(ctx,{

    type:"bar",

    data:{

        labels:[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun"
        ],

        datasets:[{

            label:"Revenue",

            data:[
                120,
                150,
                180,
                170,
                210,
                250
            ]

        }]

    }

});

}


/*=========================================
PROGRESS BAR ANIMATION
=========================================*/

window.addEventListener("load",()=>{

    document.querySelectorAll(".fill").forEach(bar=>{

        const width = getComputedStyle(bar).getPropertyValue("--width");

        bar.style.width = width;

    });

});


/*=========================================
SCROLL ANIMATION
=========================================*/

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-card");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".chart-card,.welcome")
.forEach(el=>{

    observer.observe(el);

});


/*=========================================
WINDOW RESIZE
=========================================*/

window.addEventListener("resize",()=>{

    if(window.innerWidth > 992){

        sidebar.classList.remove("show");

    }

});

//=========================================
// MENU EDIT & DELETE FUNCTIONALITY
//=========================================


// SELECT ALL FOOD CARDS

const foodCards = document.querySelectorAll(".food-card");



//=========================================
// EDIT BUTTON
//=========================================


document.querySelectorAll(".edit").forEach(button=>{


    button.addEventListener("click",()=>{


        const card = button.closest(".food-card");


        const foodName = card.querySelector("h3");

        const foodPrice = card.querySelector(".food-bottom h4");

        const category = card.querySelector(".category");


        let newName = prompt(
            "Enter Food Name:",
            foodName.innerText
        );


        if(newName !== null && newName.trim() !== ""){

            foodName.innerText = newName;

        }



        let newPrice = prompt(
            "Enter Food Price:",
            foodPrice.innerText.replace("₹","")
        );


        if(newPrice !== null && newPrice.trim() !== ""){

            foodPrice.innerText = "₹" + newPrice;

        }



        let newCategory = prompt(
            "Enter Category:",
            category.innerText
        );


        if(newCategory !== null && newCategory.trim() !== ""){

            category.innerText = newCategory;

        }



        alert("Menu item updated successfully");


    });


});






//=========================================
// DELETE BUTTON
//=========================================


document.querySelectorAll(".delete").forEach(button=>{


    button.addEventListener("click",()=>{


        const card = button.closest(".food-card");



        const foodName =
        card.querySelector("h3").innerText;



        let confirmDelete = confirm(

            "Are you sure you want to delete " 
            + foodName 
            + "?"

        );



        if(confirmDelete){


            card.style.animation =
            "deleteAnimation .5s ease";


            setTimeout(()=>{


                card.remove();



                checkEmptyMenu();



            },500);



        }



    });


});

/*=========================================
RESERVATION EDIT & DELETE
==========================================*/


// EDIT RESERVATION


document.querySelectorAll(".reservation-edit")
.forEach(button=>{


    button.addEventListener("click",()=>{


        const row = button.closest("tr");


        const customer =
        row.querySelector(".customer-profile span");


        const contact =
        row.children[1];


        const table =
        row.children[2];


        const time =
        row.children[3];


        const guests =
        row.children[4];



        let newCustomer = prompt(
            "Customer Name:",
            customer.innerText
        );


        if(newCustomer !== null && newCustomer.trim() !== ""){

            customer.innerText = newCustomer;

        }




        let newContact = prompt(
            "Contact Number:",
            contact.innerText
        );


        if(newContact !== null && newContact.trim() !== ""){

            contact.innerText = newContact;

        }





        let newTable = prompt(
            "Table Number:",
            table.innerText
        );


        if(newTable !== null && newTable.trim() !== ""){

            table.innerText = newTable;

        }





        let newTime = prompt(
            "Reservation Time:",
            time.innerText
        );


        if(newTime !== null && newTime.trim() !== ""){

            time.innerText = newTime;

        }




        let newGuests = prompt(
            "Number of Guests:",
            guests.innerText
        );


        if(newGuests !== null && newGuests.trim() !== ""){

            guests.innerText = newGuests;

        }



        alert("Reservation Updated Successfully");


    });


});







// DELETE RESERVATION


document.querySelectorAll(".reservation-delete")
.forEach(button=>{


    button.addEventListener("click",()=>{


        const row = button.closest("tr");


        const customer =
        row.querySelector(".customer-profile span")
        .innerText;



        let confirmDelete = confirm(

            "Delete reservation for "
            + customer
            + "?"

        );



        if(confirmDelete){



            row.style.transition=".5s";


            row.style.opacity="0";


            row.style.transform=
            "translateX(50px)";



            setTimeout(()=>{


                row.remove();


                checkReservationEmpty();



            },500);



        }



    });


});








// EMPTY TABLE CHECK


function checkReservationEmpty(){


    const tbody =
    document.querySelector(".reservation-table tbody");



    if(tbody.children.length === 0){


        tbody.innerHTML = `

        <tr>

        <td colspan="7">


        <div class="empty-reservation">


        <i class="fa-solid fa-calendar-xmark"></i>


        <h3>
        No Reservations Found
        </h3>


        <p>
        Add new customer bookings.
        </p>


        </div>


        </td>

        </tr>

        `;


    }


}


//=========================================
// CHECK EMPTY MENU
//=========================================


function checkEmptyMenu(){


    const grid =
    document.querySelector(".food-grid");

    }


/*=========================================
CUSTOMER VIEW BUTTON
=========================================*/

document.querySelectorAll(".customer-view").forEach(button => {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const customerName =
            row.querySelector(".customer-profile span").innerText;

        const contact =
            row.cells[1].innerText;

        const email =
            row.cells[2].innerText;

        const orders =
            row.cells[3].innerText;

        const spent =
            row.cells[4].innerText;

        const status =
            row.cells[5].innerText;

        alert(
            "Customer Details\n\n" +
            "Name : " + customerName +
            "\nContact : " + contact +
            "\nEmail : " + email +
            "\nOrders : " + orders +
            "\nSpent : " + spent +
            "\nStatus : " + status
        );

    });

});


/*=========================================
CUSTOMER DELETE BUTTON
=========================================*/

document.querySelectorAll(".customer-delete").forEach(button => {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const customerName =
            row.querySelector(".customer-profile span").innerText;

        const confirmDelete = confirm(
            "Delete customer '" + customerName + "' ?"
        );

        if (confirmDelete) {

            row.style.animation = "deleteCustomer .5s ease forwards";

            setTimeout(() => {

                row.remove();

                checkCustomerTable();

            }, 500);

        }

    });

});


/*=========================================
CHECK EMPTY TABLE
=========================================*/

function checkCustomerTable() {

    const tbody =
        document.querySelector(".customer-table tbody");

    if (tbody.rows.length === 0) {

        tbody.innerHTML = `

        <tr>

            <td colspan="7" class="empty-customer">

                <i class="fa-solid fa-users"></i>

                <h3>No Customers Found</h3>

                <p>Add new customers to display here.</p>

            </td>

        </tr>

        `;

    }

}