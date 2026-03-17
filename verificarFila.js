let numeros = [1, 2, 3, 4, 4, 7,8,6];
function verificarRepetidos(numeros){
let repetidos = false;

let vistos = [];

numeros.forEach(numero => {
    if (vistos.includes(numero)) {
        repetidos = true;
        console.log("Número repetido encontrado: " + numero);
    } else {
        vistos.push(numero);
    }
});
return repetidos;
};
console.log(verificarRepetidos(numeros));