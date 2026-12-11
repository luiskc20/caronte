/* 
    defino la función cargaServicios()
    No se ejecuta nada hasta que se llame a la función
*/
async function cargarServicios(){ //hay que esperar al resultado
    // alert ("CARGANDO SERVICIOS ...");
    // fecth lee archivos y consulta peticios a la API (Internet)
    // fetch ("http://www.caronte.es/api/servicios") //api
    fetch('../figma/data/servicios.json') //carga un archivo json local
        .then(response => response.json())
        .then(servicios => {
            //codigo js
            // Seleccionamos el <article> que ya existe dentro de <nav id="texto">
            const catalogo = document.querySelector('main nav#texto article');
            servicios.forEach (servicio => {
                // Creamos un <nav> igual que en tu HTML original para que coja el CSS
                const card = document.createElement('nav'); //crea un nodo html
                //contenedor.innerHTML = `Catalogo de Prodcutos`;
                //con innerHTML escribo el contenido del nodo <nav> creado anteriormente
                console.log(servicio);
                card.innerHTML = 
                `
                    <img src="${servicio.imagen}" alt="${servicio.imagenAlt}">
                    <nav id="bloq">
                        <h1>${servicio.nombre}</h1>
                        <span>${servicio.descripcion}</span>
                    </nav>
                `;
                // card.addEventListener('click', () => {
                // creamos el parametros codigo = id del producto
                // window.location.href = `src/detalle.html?isbn=${servicio.isbn}
                // });
                catalogo.appendChild(card);
            });
        })
}

// Llamada a la función para que se ejecute
cargarServicios();