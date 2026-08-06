const slider = document.querySelector(".feedback-card-container");
const cards = Array.from(document.querySelectorAll(".feedback-card"));
const dots = document.querySelectorAll(".dot");

const visibleCards = 3;
let currentIndex = 0;

// Clone first 2 cards
for (let i = 0; i < visibleCards - 1; i++) {
    slider.appendChild(cards[i].cloneNode(true));
}

const allCards = document.querySelectorAll(".feedback-card");

function slideTo(index) {

    currentIndex = index;

    const gap = 20;
    const cardWidth = allCards[0].offsetWidth + gap;

    slider.style.transition = "transform .5s ease";
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

slider.addEventListener("transitionend", () => {

    if (currentIndex === cards.length) {

        slider.style.transition = "none";

        currentIndex = 0;

        const gap = 20;
        const cardWidth = allCards[0].offsetWidth + gap;

        slider.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[0].classList.add("active");
    }

});

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        slideTo(index);

    });

});

































function login()
{
    let email =  document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    //simple condition
    if(email==="shitalgurale@gmail.com" && password ==="1234")
    {

        //save login state in localstorage
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user",email);

        //redirrct

        window.location.href = "index.html";
        
    }else{
            error.innerText ="Invalid Email or Password";
        }
}



function togglePassword(){

    let passwordInput = document.getElementById("password");

    if(passwordInput.type === "password"){
        passwordInput.type ="text";
    
    }else{
        passwordInput.type = "password";
    }
}

