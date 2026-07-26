/*==========================================================
                    TYPING ANIMATION
==========================================================*/

const typingText = document.getElementById("typing");
const words = [
    "Electrical Engineering Student",
    "Core Electrical Enthusiast",
    "Aspiring Electrical Engineer",
    "Problem Solver",
    "Lifelong Learner"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typeEffect(){
    const currentWord = words[wordIndex];
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }
    typingText.textContent = currentWord.substring(0, charIndex);
    let speed = isDeleting ? 50 : 100;
    if(!isDeleting && charIndex === currentWord.length){
        speed = 1500;
        isDeleting = true;
    }
    else if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex++;
        if(wordIndex === words.length){
            wordIndex = 0;
        }
        speed = 500;
    }
    setTimeout(typeEffect, speed);
}
typeEffect();