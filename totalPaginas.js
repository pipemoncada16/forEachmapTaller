let biblioteca = {
nombre:"Biblioteca",
libros:[
{titulo:"JavaScript", paginas:300},
{titulo:"Python", paginas:250}
]
};

function totalPaginas(biblioteca){

let total = 0;

biblioteca.libros.forEach(libro => {

total = total + libro.paginas;

});

return total;

}

console.log(totalPaginas(biblioteca));