let precios = [100,200,300];

function calcularIVA(precios){

let nuevosPrecios = precios.map(precio => {

return precio * 1.19;

});

return nuevosPrecios;

}

console.log(calcularIVA(precios));