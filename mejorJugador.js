let jugadores = [
{nombre:"Carlos", puntos:[10,20,30]},
{nombre:"Maria", puntos:[15,25,10]}
];

function mejorJugador(jugadores){

let mejor = "";
let mayor = 0;

jugadores.forEach(jugador => {

let suma = 0;

jugador.puntos.forEach(punto => {

suma = suma + punto;

});

if(suma > mayor){

mayor = suma;
mejor = jugador.nombre;

}

});

console.log(`${mejor} tiene el mayor puntaje: ${mayor}`);

}

mejorJugador(jugadores);