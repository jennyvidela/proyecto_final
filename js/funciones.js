const nav = document.querySelector("nav");
const botones = document.querySelectorAll(".abrir,.cerrar");

for(let i = 0; i<2 ; i++){
   botones[i].addEventListener("click", function(){
      nav.classList.toggle("desplegado");
   });
}





