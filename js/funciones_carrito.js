const productos = document.querySelectorAll(".productCardIconos");
const contadorCarrito = document.querySelector("#contadorCarrito");
const listaCarrito = document.querySelector(".listaCarrito");
const vaciarCarrito = document.querySelector(".vaciarCarrito");
const carritoVacio = document.querySelector(".carritoVacio");


let carrito = [];


// cantidad y añadir productos

productos.forEach(producto => {

    const sumar = producto.querySelector(".sumar");
    const restar = producto.querySelector(".restar");
    const cantidad = producto.querySelector(".cantidad");
    const agregar = producto.querySelector(".agregarCarrito");
    const mensaje = producto.querySelector(".mensajeCarrito");

    let unidades = 1;
    let temporizador;


    sumar.addEventListener("click", () => {
        unidades++;
        cantidad.innerText = unidades;
    });

    restar.addEventListener("click", () => {
        if (unidades > 1) {
            unidades--;
            cantidad.innerText = unidades;
        }
    });


    // Añadir producto al carrito

    agregar.addEventListener("click", () => {

        const nombre = agregar.dataset.producto;

        const productoExistente = carrito.find(item => {
            return item.nombre === nombre;
        });

        if (productoExistente) {

            productoExistente.cantidad += unidades;

        } else {

            carrito.push({
                nombre: nombre,
                cantidad: unidades
            });

        }

        // Reiniciar cantidad

        unidades = 1;
        cantidad.innerText = unidades;

        actualizarCarrito();


        // Mostrar mensaje de confirmación

        mensaje.innerText = "¡Producto agregado correctamente!";

        clearTimeout(temporizador);


        // Eliminar mensaje después de 3 segundos

        temporizador = setTimeout(() => {
            mensaje.innerText = "";
        }, 3000);

    });

});


// actualizar carrito

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let totalCarrito = 0;

    carrito.forEach((producto, i) => {

        totalCarrito += producto.cantidad;

        const li = document.createElement("li");
        const texto = document.createElement("span");

        texto.innerText = `${producto.nombre} x ${producto.cantidad}`;

  
        const botonRestar = document.createElement("button");

        botonRestar.innerText = "−";
        botonRestar.classList.add("restarProducto");
        botonRestar.setAttribute("aria-label", `Restar una unidad de ${producto.nombre}`);

     
        const botonEliminar = document.createElement("button");

        botonEliminar.innerText = "Eliminar";
        botonEliminar.classList.add("eliminarProducto");

 
        botonRestar.addEventListener("click", () => {

            producto.cantidad--;

            if (producto.cantidad === 0) {
                carrito.splice(i, 1);
            }

            actualizarCarrito();

        });

        botonEliminar.addEventListener("click", () => {

            carrito.splice(i, 1);

            actualizarCarrito();

        });

        li.appendChild(texto);
        li.appendChild(botonRestar);
        li.appendChild(botonEliminar);

        listaCarrito.appendChild(li);

    });

    contadorCarrito.innerText = totalCarrito;
    carritoVacio.hidden = carrito.length > 0;

}


// vaciar carrito

vaciarCarrito.addEventListener("click", () => {

    carrito = [];

    actualizarCarrito();

});




actualizarCarrito();