/*==========================================================
                    HAMBURGER MENU
==========================================================*/


const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.querySelector(".nav-menu");

const navLinks = document.querySelectorAll(".nav-link");



menuToggle.addEventListener("click",()=>{


    menuToggle.classList.toggle("active");


    navMenu.classList.toggle("active");


});




// Close menu after clicking link

navLinks.forEach(link=>{


    link.addEventListener("click",()=>{


        navMenu.classList.remove("active");

        menuToggle.classList.remove("active");


    });


});