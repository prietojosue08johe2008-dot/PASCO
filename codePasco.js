// Variables globales
let lugares = null;
let lugarActual = 0;

// Elementos del DOM
const vistaCuadricula = document.getElementById('vista-cuadricula');
const vistaDetalle = document.getElementById('vista-detalle');
const contenedorDetalle = document.getElementById('contenedor-detalle');
const tituloLugar = document.getElementById('titulo-lugar');
const imagenLugar = document.getElementById('imagen-lugar');
const infoUbicacion = document.getElementById('info-ubicacion');
const infoAltitud = document.getElementById('info-altitud');
const descripcionLugar = document.getElementById('descripcion-lugar');
const listaDatos = document.getElementById('lista-datos');

// Cargar los datos desde JSON
cargarLugares();

async function cargarLugares() {
    try {
        const respuesta = await fetch('recetas.json'); // tu JSON
        lugares = await respuesta.json();
        iniciarApp();
    } catch (error) {
        console.log('Error cargando los lugares:', error);
        // Datos de ejemplo si no carga el JSON
        lugares = {
            "Mirador de San Francisco": {
                "Info": {
                    "ubicacion": "Cerro de Pasco",
                    "altitud": "4,380 msnm",
                    "categoria": "Panorámico",
                    "clima": "Frío",
                    "descripcion": "Mirador natural con vistas panorámicas de la ciudad y las montañas circundantes."
                },
                "Datos": [
                    "Cámara fotográfica",
                    "Ropa abrigadora",
                    "Zapatos cómodos",
                    "Disfrutar de las vistas panorámicas"
                ],
                "Imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXi2wEyagIQsrM4KlhzhgPh7OcrzJFUpxJSQ&s",
                "color": "#DCEFFB"
            }
        };
        iniciarApp();
    }
}

function iniciarApp() {
    mostrarCuadricula();
}

function mostrarCuadricula() {
    vistaCuadricula.innerHTML = '';
    const nombresLugares = Object.keys(lugares);

    nombresLugares.forEach((nombre, indice) => {
        const lugar = lugares[nombre];

        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta mostrar';

        const imagen = document.createElement('img');
        imagen.src = lugar.Imagen;
        imagen.alt = nombre;

        const contenido = document.createElement('div');
        contenido.className = 'tarjeta-contenido';

        const titulo = document.createElement('h3');
        titulo.className = 'tarjeta-titulo';
        titulo.textContent = nombre;

        const info = document.createElement('div');
        info.className = 'tarjeta-info';
        info.innerHTML = `📍 ${lugar.Info.ubicacion} &nbsp; 🌡️ ${lugar.Info.clima || 'N/A'}`;

        const descripcion = document.createElement('p');
        descripcion.className = 'tarjeta-descripcion';
        descripcion.textContent = lugar.Info.descripcion;

        tarjeta.onclick = () => mostrarDetalle(indice);

        contenido.appendChild(titulo);
        contenido.appendChild(info);
        contenido.appendChild(descripcion);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(contenido);
        vistaCuadricula.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice) {
    lugarActual = indice;
    actualizarDetalle();

    vistaCuadricula.style.display = 'none';
    vistaDetalle.style.display = 'block';
    contenedorDetalle.classList.add('mostrar');
    window.scrollTo(0, 0);
}

function volverACuadricula() {
    vistaDetalle.style.display = 'none';
    vistaCuadricula.style.display = 'grid';
}

function lugarAnterior() {
    lugarActual--;
    if (lugarActual < 0) lugarActual = Object.keys(lugares).length - 1;
    actualizarDetalle();
    window.scrollTo(0, 0);
}

function lugarSiguiente() {
    lugarActual++;
    if (lugarActual >= Object.keys(lugares).length) lugarActual = 0;
    actualizarDetalle();
    window.scrollTo(0, 0);
}

function actualizarDetalle() {
    const nombresLugares = Object.keys(lugares);
    const nombre = nombresLugares[lugarActual];
    const lugar = lugares[nombre];

    tituloLugar.textContent = nombre;
    imagenLugar.src = lugar.Imagen;
    imagenLugar.alt = nombre;
    infoUbicacion.textContent = `Ubicación: ${lugar.Info.ubicacion}`;
    infoAltitud.textContent = `Altitud: ${lugar.Info.altitud}`;
    descripcionLugar.textContent = lugar.Info.descripcion;

    listaDatos.innerHTML = '';
    lugar.Datos.forEach(dato => {
        const li = document.createElement('li');
        li.textContent = dato;
        listaDatos.appendChild(li);
    });

    if (lugar.color) contenedorDetalle.style.borderLeft = `5px solid ${lugar.color}`;
}
