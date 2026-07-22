const menuButton = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click",()=>{


    if(navLinks.style.display==="flex"){

        navLinks.style.display="none";

    }

    else{

        navLinks.style.display="flex";

    }


});



// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(link=>{


link.addEventListener("click",function(e){

e.preventDefault();


document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});


});


});