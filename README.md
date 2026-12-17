# Cosmética Natural

## Páginas Maquetadas / Estructura

- Inicio - index.html
- Productos - productos.html
- Filosofía - filosofia.html
- Contacto - contacto.html
- Ficha de producto - muestra.html

El menú principal permite acceder a Inicio, Productos, Filosofía y Contacto. Desde Inicio, el botón «Explorar fórmulas» conduce a la ficha de producto y el botón «Explorar» a la página de productos.

PET 4/
├── index.html
├── productos.html
├── filosofia.html
├── contacto.html
├── muestra.html
├── css/
|   ├── style.css
│   ├── style_filosofia.css
│   └── style_contacto.css
├── js/
│   └── funciones.js
├── img/
│   └── Imágenes e iconos (JPG, PNG y SVG)
└── README.md

En la carpeta css, se encuentran 3 hojas de estilo:
- style.css : estilos globales y del index
- style_filosofia : contiene los estilos de fisolofia.html, productos.html y muestra.html porque se reutilizaron las clases al tener estructuras similares.

El fichero funciones.js, es de uso exclusivo en este momento para dar funcionalidad al <nav> del header.


## Arquitectura

```mermaid
    flowchart TB
    WEB["CÓSMETICA NATURAL"] --> A["Inicio"] & B["Productos"] & C["Filosofía"] & D["Contacto"]
    A --> E["Ficha de producto"]
```

## Aclaraciones de contenido

#### Modal
Los botones en productos.html
(en el section "productosGridIconos")
y preguntas frecuentes en contacto.html (en el article "informacionPreguntas") se resolverán con modales con javascript.

#### Slide

En el inicio, habrá un slider que muestre diferentes imagenes (primer section con clase "slider"). 

#### Tabs

En la página muestras.html, habrá una navegación interna (Información del Producto | Nota del fabricante | Ingredientes | Consejos de uso) que muestre diferente información de acuerdo se vaya navegando.



## PET 5 

#### Slide
Añadí funcionalidad al slide de la página de Inicio(index.html):

- Primero seleccioné todas las imágenes del slider y creé un contador para saber qué imagen está visible. 
- Guardé la cantidad total de imágenes utilizando length. Mediante setInterval hago que las imágenes cambien cada 3 segundos. Primero elimino la clase imagenVisible de la imagen actual y aumento el contador para pasar a la siguiente imagen.
- También utilicé un condicional if/else para comprobar si el contador llegó a la última imagen. Si es así, vuelve a cero para comenzar nuevamente desde la primera imagen.
- Por último, agrego la clase imagenVisible a la imagen correspondiente. De esta manera, el slider funciona de forma automática y continua.

#### Modal

Añadí los modales a los botones de la página de Productos(productos.html): 

- Primero seleccioné todos los botones de los productos, el modal y los artículos que contienen la información de cada uno.
- Mediante un forEach recorro todos los botones y les asigno un evento click. Cuando se hace click en uno de ellos, compruebo si hay algún artículo visible y, en caso de que lo haya, elimino la clase mostrar.
- Luego, utilizando el índice i, agrego la clase mostrar al artículo correspondiente y al modal para hacerlo visible.
- Por último, agregué un evento click al botón de cerrar, que elimina la clase mostrar del modal para ocultarlo.

#### Tabs

En la página Muestras(muestras.html) añadí la navegación de los tabs:

- Primero seleccioné todos los botones y los contenidos correspondientes a cada tab.
- Mediante un forEach recorro todos los botones y les asigno un evento click. Cuando se hace clic en uno de ellos, elimino la clase botonActivo del botón que estaba seleccionado y se la agrego al nuevo botón.
- Luego, elimino la clase visible del contenido que se estaba mostrando y, utilizando el índice i, agrego esta clase al contenido correspondiente al botón seleccionado. De esta manera, al hacer clic en cada tab, cambia tanto el botón activo como el contenido que se muestra, sin necesidad de recargar la página.

#### Formulario

Simulé el envío del formulario de contacto:

- Primero seleccioné el formulario y el mensaje de confirmación, que inicialmente está oculto mediante CSS.
- Luego, mediante un evento submit, detecto cuando el usuario envía el formulario. Utilicé preventDefault() para evitar que la página se recargue.
- A continuación, agrego la clase mostrarMensaje para hacer visible el mensaje de confirmación.
- Por último, utilizo reset() para vaciar todos los campos del formulario.

También agregue validaciones al formulario.  Si el usuario completa incorrectamente el email, se muestra un mensaje en el campo correspondiente, asi mismo, marque todos los campos requeridos como tal.


## TRABAJO FINAL


Mejoré el SEO y los encabezados; además, agregué el carro de compra, donde se pueden añadir y eliminar productos con su descripción. El carrito también suma los diferentes ítems.



