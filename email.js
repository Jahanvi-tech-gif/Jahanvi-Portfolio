/*==========================================================
                    CONTACT FORM VALIDATION
                    + EMAILJS INTEGRATION
==========================================================*/


const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const subjectInput = document.getElementById("subject");

const messageInput = document.getElementById("message");

const submitButton = document.getElementById("submit-btn");

const successMessage = document.querySelector(".form-success");



/*==========================================================
                    EMAILJS INITIALIZATION
==========================================================*/


emailjs.init("N-QCZAaUG-b0g6U-a");

/*
----------------------------------------------------------
PASTE YOUR EMAILJS PUBLIC KEY HERE

Example:

emailjs.init("8HGDs8sdj83hfjK");

----------------------------------------------------------
*/





/*==========================================================
                    ERROR FUNCTION
==========================================================*/


function showError(input, message) {


    const errorElement = input.parentElement.querySelector(
        ".error-message"
    );


    errorElement.innerText = message;


    input.classList.add("input-error");

    input.classList.remove("input-success");


}





/*==========================================================
                    SUCCESS FUNCTION
==========================================================*/


function showSuccess(input) {


    const errorElement = input.parentElement.querySelector(
        ".error-message"
    );


    errorElement.innerText = "";


    input.classList.remove("input-error");

    input.classList.add("input-success");


}





/*==========================================================
                    EMAIL VALIDATION
==========================================================*/


function validateEmail(email) {


    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return pattern.test(email);


}





/*==========================================================
                    FORM SUBMIT
==========================================================*/


contactForm.addEventListener(
    "submit",
    function(event){


        event.preventDefault();



        let isValid = true;



        const nameValue = nameInput.value.trim();

        const emailValue = emailInput.value.trim();

        const subjectValue = subjectInput.value.trim();

        const messageValue = messageInput.value.trim();





        // Name Validation

        if(nameValue.length < 2){


            showError(
                nameInput,
                "Please enter your name"
            );


            isValid = false;


        }

        else{


            showSuccess(nameInput);


        }





        // Email Validation

        if(!validateEmail(emailValue)){


            showError(
                emailInput,
                "Please enter a valid email"
            );


            isValid = false;


        }

        else{


            showSuccess(emailInput);


        }





        // Subject Validation

        if(subjectValue.length < 3){


            showError(
                subjectInput,
                "Please enter subject"
            );


            isValid = false;


        }

        else{


            showSuccess(subjectInput);


        }





        // Message Validation

        if(messageValue.length < 10){


            showError(
                messageInput,
                "Message should contain at least 10 characters"
            );


            isValid = false;


        }

        else{


            showSuccess(messageInput);


        }





        // Stop if invalid

        if(!isValid){

            return;

        }





        /*==================================================
                    EMAILJS SEND
        ==================================================*/



        submitButton.classList.add("loading");

        submitButton.querySelector("span").innerText =
            "Sending...";



        emailjs.send(

            "service_ntskule",

            /*
            ----------------------------------------------
            ADD YOUR EMAILJS SERVICE ID HERE

            Example:

            service_ab12xyz

            ----------------------------------------------
            */


            "template_lyqm31i",

            /*
            ----------------------------------------------
            ADD YOUR EMAILJS TEMPLATE ID HERE

            Example:

            template_8sh7kd2

            ----------------------------------------------
            */


            {


                from_name: nameValue,


                from_email: emailValue,


                subject: subjectValue,


                message: messageValue


            }



        )



        .then(function(){



            successMessage.innerText =
            "✓ Message sent successfully.";



            contactForm.reset();



            submitButton.querySelector("span").innerText =
            "Send Message";



            submitButton.classList.remove("loading");



        })



        .catch(function(error){



            successMessage.innerText =
            "✗ Something went wrong. Please try again.";



            submitButton.querySelector("span").innerText =
            "Send Message";



            submitButton.classList.remove("loading");



            console.log(error);



        });



    }

);