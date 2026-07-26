/*==========================================================
                SCROLL REVEAL ANIMATION
==========================================================*/


const revealElements = document.querySelectorAll(

    ".section-header,\
     .home-content,\
     .home-image,\
     .about-content,\
     .about-card,\
     .education-content,\
     .skills-card,\
     .project-card,\
     .experience-card,\
     .certificate-card,\
     .contact-card,\
     .footer"

);



// Automatically add reveal class

revealElements.forEach((element) => {

    element.classList.add("reveal");

});



function revealOnScroll() {

    const windowHeight = window.innerHeight;

    const revealPoint = 120;



    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;



        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}



window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);