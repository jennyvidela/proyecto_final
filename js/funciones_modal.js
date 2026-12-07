// codigo modal


const botonesModal = document.querySelectorAll(".productosGridIconos .productosPrincipalesGridIconos .productCardIconos .botonModal");
const modal = document.querySelector(".modal");
const articleModal = document.querySelectorAll(".modal article");


botonesModal.forEach((button, i)=>{
   button.addEventListener("click",()=>{
      const articuloVisible = document.querySelector(".modal article.mostrar");
      if(articuloVisible){
         articuloVisible.classList.remove("mostrar");
      }
      articleModal[i].classList.add("mostrar");

      modal.classList.add("mostrar");
   })
});

const botonCerrar = document.querySelector("#cerrar");

botonCerrar.addEventListener("click",()=>{
   modal.classList.remove("mostrar");
})
