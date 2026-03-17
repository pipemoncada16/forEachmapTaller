let personas = [
{nombre:"andres"},
{nombre:"diana"},
{nombre:"travis"}
];

function nombresMayusculas(personas){

let resultado = personas.map(persona => {

return {
nombre: persona.nombre.toUpperCase()
};

});

return resultado;

}

console.log(nombresMayusculas(personas));