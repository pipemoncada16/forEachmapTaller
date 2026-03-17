let matrizBuscar = [
[1,2,3],
[4,5,6],
[7,8,9]
];

function buscarNumero(matriz, numero){

matriz.forEach((fila,i) => {

    fila.forEach((valor,j) => {

        if(valor === numero){
            console.log(`Número encontrado en fila ${i} columna ${j}`);
        }

    });

});

}

buscarNumero(matrizBuscar,5);