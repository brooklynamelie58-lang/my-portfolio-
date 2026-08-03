const modeBtn=
document.getElementById("modebtn">
;

modeBtn.addEventListener("click", function () {

document.body.classList.toggle("dark-mode");
});

function toggleDarkmode()
document.body.classList.toggle("dark-mode");
}

let mybutton = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}