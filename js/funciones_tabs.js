//codigo de tabs 

const botonesTabs = document.querySelectorAll(".descripcionDeProducto ul li button");
const contenidosTabs = document.querySelectorAll(".contenidoTabs .descripcionDeProductoDetalle");


botonesTabs.forEach((button, i)=>{
   button.addEventListener("click",()=>{

      //seleccionar boton activo 
      const botonActivo = document.querySelector(".descripcionDeProducto ul li button.botonActivo");
      botonActivo.classList.remove("botonActivo");
      button.classList.add("botonActivo");

      //seleccionar article activo 
      const actualmenteActivo = document.querySelector(".contenidoTabs .descripcionDeProductoDetalle.visible");
      actualmenteActivo.classList.remove("visible");
      contenidosTabs[i].classList.add("visible");
      
   });
});