let matriz = [
[1,2,3],
[4,5,6],
[7,8,9]
];

function sumarMatriz(matriz){

let suma = 0;

matriz.forEach(fila => {

    fila.forEach(numero => {

        suma = suma + numero;

    });

});

return suma;

}

console.log(sumarMatriz(matriz));