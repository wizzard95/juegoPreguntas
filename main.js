// ? importar preguntas y respuestas
import { preguntasYRespuestas } from "./preguntas-y-respuestas.js";


// ? variables

let preguntasSeleccionadas = [];
let puntaje = 0;

/* console.log(Object.keys(preguntasYRespuestas)) */

// ? seleccionar los elementos del dom 

const contenedorPregunta = document.querySelector('#contenedor-pregunta');
const contenedorOpciones = document.querySelector('#contenedor-opciones')
const contenedorResultado = document.querySelector('#contenedor-resultado')

//* punto de entrada del programa
mostrarTemas()


function mostrarTemas(){

contenedorResultado.innerHTML = '';    
contenedorPregunta.innerHTML = `<h2 class="pregunta">Selecciona el tema:</h2>`;


// ? recorremos las propiedades del objeto seleccionando 
Object.keys(preguntasYRespuestas).forEach((opcion) => {
/*     console.log(opcion) */
 // * IMPORTANTE PONER EL += PARA QUE VAYA RECORRIENDO TODAS LAS ALTERNATIVAS
    contenedorOpciones.innerHTML += `<p class="opcion">${opcion.toUpperCase()}</p>`
})


// ? esto es una lista de nodos que se extraen del otro archivo js
const opciones = contenedorOpciones.querySelectorAll('.opcion'); 
/* console.log(opciones) */
opciones.forEach((opcion)=>{
    /* console.log(opcion) */
    opcion.addEventListener('click', ()=> {
         /* console.log(opcion.innerHTML) */
         const tema = opcion.innerHTML.toLowerCase();
         /* console.log(tema) */
         seleccionarTema(tema)
    })
})
}
// ? mostrar la primera pregunta dependiendo del tema que se haya seleccionado
function seleccionarTema(tema){
    /* console.log(preguntasYRespuestas[tema]) */
  preguntasSeleccionadas = preguntasYRespuestas[tema]
  /* console.log(preguntasSeleccionadas) */
  mostrarPregunta(0)
} 



// ? funcion para mostrar la primera pregunta pregunta
function mostrarPregunta(indice){
   /*  console.log(preguntasSeleccionadas[indice]) */

   if (indice >= preguntasSeleccionadas.length) {
        mostrarResultado()
        return;
   }


   // * ES MEJOR EXTRAER LOS DATOS A TRAVES DE LA DESESTRUCTURACION

   const {pregunta, respuestaCorrecta, respuestas} = preguntasSeleccionadas[indice]
  /*   const pregunta = preguntasSeleccionadas[indice].pregunta; */
/*     console.log(pregunta) */
    contenedorPregunta.innerHTML = `<h2 class="pregunta">${pregunta}</h2>`;
    mostrarOpciones(respuestas, respuestaCorrecta, indice);
}

//? funcion para mostrar las opciones de respuesta
function mostrarOpciones(respuestas, respuestaCorrecta, indice){
   /*  console.log(respuestas) */
   contenedorOpciones.innerHTML = '';
   respuestas.forEach((respuesta) => {

        // * IMPORTANTE PONER EL += PARA QUE VAYA RECORRIENDO TODAS LAS ALTERNATIVAS
        contenedorOpciones.innerHTML += `<p class="opcion">${respuesta}</p>`;
   });

   // * podemos acceder al NodeList de los elementos de la lista de alternativas
   const opciones = contenedorOpciones.querySelectorAll('.opcion');
   /* console.log(opciones) */
   opciones.forEach((opcion) => {
        /* console.log(opcion) */
        opcion.addEventListener('click',()=>{
            // * se ocupa el innerHTML en el console.log para mostrar el contenido del elemento
            /* console.log(opcion) */ /* console.log(opcion.innerHTML) */

            // ? comparara lo que el usuario hizo click con la respuesta correcta 
            if (opcion.textContent === respuestaCorrecta) {
                /* console.log('CORRECTO') */
                puntaje++;
                opcion.classList.add('correcto');
            }else{
                /* console.log('INCORRECTO') */
                opcion.classList.add('incorrecto')
            }

            // ? cambiar la preguntra despues de hacer click
            setTimeout(()=> {
                 mostrarPregunta(indice + 1);
            }, 500)
           
        })
   });
}

// ? funcion para mostrar el resultado
function mostrarResultado(){
    contenedorPregunta.innerHTML = '';
    contenedorOpciones.innerHTML = '';
    contenedorResultado.innerHTML = `<h2 class="total">Haz acertado ${puntaje} 
    de ${preguntasSeleccionadas.length} preguntas</h2>                                
    <div class="contenedor-boton">
        <button id="reiniciarBtn">REINICIAR</button>
    </div>   
     `;

     const botonReiniciar = contenedorResultado.querySelector('#reiniciarBtn');
     botonReiniciar.addEventListener('click', ()=> {
        puntaje = 0;
        mostrarTemas()
     })
}