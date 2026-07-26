/*==========================================================
                    HEADER SCROLL EFFECT
==========================================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } 
    
    else {

        header.classList.remove("scrolled");

    }

});





/*==========================================================
                    ACTIVE NAVIGATION LINK
==========================================================*/

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    const scrollY = window.pageYOffset;

    sections.forEach((section) => {

        const sectionHeight = section.offsetHeight;

        const sectionTop = section.offsetTop - 120;

        const sectionId = section.getAttribute("id");

        if (
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ) {

            navLinks.forEach((link) => {

                link.classList.remove("active-link");

            });

            const activeLink = document.querySelector(
                '.nav-link[href="#' + sectionId + '"]'
            );

            if (activeLink) {

                activeLink.classList.add("active-link");

            }

        }

    });

});





/*==========================================================
                    BACK TO TOP BUTTON
==========================================================*/

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } 
    
    else {

        backToTop.classList.remove("show");

    }

});



backToTop.addEventListener("click", (e) => {

    e.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});