/* 
    defino la función cargaServicios()
    No se ejecuta nada hasta que se llame a la función
*/
async function cargarServicios(){ //hay que esperar al resultado
    // alert ("CARGANDO SERVICIOS ...");
    // fecth lee archivos y consulta peticios a la API (Internet)
    // fetch ("http://www.caronte.es/api/servicios") //api
    // fetch('https://www.pcomponentes/ordenadores/portatiles')
    fetch('../figma/data/servicios.json') //carga un archivo json local
        .then(response => response.json())
        .then(servicios => { //funcion de flecha que recibe en un objeto json
                console.log(servicios);
                const catalogo = document.getElementById('servicios');
                // Como inyecto?
                servicios.forEach (servicio => {
                    const card = document.createElement('article'); //crea un nodo html <article></article>
                    console.log(card);
                    catalogo.appendChild(card); //inyecta el nodo <article> en el nodo <section id="servicios">
                    card.innerHTML =
                    `
                        <figure>
                            <img src=${servicio.imagen}/>
                        </figure>
                        <div class="texto">
                            <h2>${servicio.nombre}</h2>
                            <p>${servicio.descripcion}</p>
                        </div>
                    `;
                catalogo.appendChild(card); //inyecta el nodo <article> en el nodo <section id="servicios">
            })
        })
        }

// Llamada a la función para que se ejecute
cargarServicios();