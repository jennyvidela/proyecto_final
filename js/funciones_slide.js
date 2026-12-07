
const imagenes = document.querySelectorAll(".sliderImagen");
let contadorImagen = 0;//para saber cual tendre visible
const cantidadImagenes = imagenes.length;//contar las imagenes

setInterval(()=>{
    imagenes[contadorImagen].classList.remove("imagenVisible");
     
    if(contadorImagen===cantidadImagenes-1){
        contadorImagen=0;
    }else{
        contadorImagen++;
    }

   

    imagenes[contadorImagen].classList.add("imagenVisible");




},3000);