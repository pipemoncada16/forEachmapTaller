let estudiantes = [
{nombre:"Ana", notas:[4,5,3]},
{nombre:"Luis", notas:[3,2,4]}
];

function promedioEstudiantes(estudiantes){

estudiantes.forEach(estudiante => {

let suma = 0;

estudiante.notas.forEach(nota => {

suma = suma + nota;

});

let promedio = suma / estudiante.notas.length;

console.log(`${estudiante.nombre} Promedio: ${promedio}`);

});

}

promedioEstudiantes(estudiantes);