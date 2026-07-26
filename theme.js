/*==========================================================
                    THEME CHANGE
==========================================================*/


const themeButton = document.getElementById("theme-toggle");

const htmlElement = document.documentElement;



// Default Theme

if(localStorage.getItem("theme")){

    htmlElement.setAttribute(
        "data-theme",
        localStorage.getItem("theme")
    );

}

else{

    htmlElement.setAttribute(
        "data-theme",
        "dark"
    );

}




// Icon Update Function

function updateThemeIcon(){

    if(htmlElement.getAttribute("data-theme") === "dark"){

        themeButton.innerHTML = 
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeButton.innerHTML = 
        '<i class="fa-solid fa-moon"></i>';

    }

}



updateThemeIcon();




// Theme Toggle

themeButton.addEventListener("click",()=>{


    let currentTheme = 
    htmlElement.getAttribute("data-theme");



    if(currentTheme === "dark"){

        htmlElement.setAttribute(
            "data-theme",
            "light"
        );

        localStorage.setItem(
            "theme",
            "light"
        );

    }


    else{

        htmlElement.setAttribute(
            "data-theme",
            "dark"
        );

        localStorage.setItem(
            "theme",
            "dark"
        );

    }



    updateThemeIcon();


});