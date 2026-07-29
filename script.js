const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function(){

document.body.classList.toggle("light-mode");

themeBtn.innerHTML =
document.body.classList.contains("light-mode")
? "☀️"
: "🌙";

});

const text = "PCB Design Engineer\nAltium Designer\nElectronics Engineer";

let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML +=
text.charAt(i) === "\n" ? "<br>" : text.charAt(i);

i++;

setTimeout(typing,70);

}

}

typing();
const topBtn = document.getElementById("top-btn");


window.addEventListener("scroll", function(){

if(window.scrollY > 300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});


topBtn.addEventListener("click", function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});