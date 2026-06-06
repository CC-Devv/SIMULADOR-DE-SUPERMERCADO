let no_articulos = 0;
let total = 0;

function PRECIO(precio) {

    no_articulos = no_articulos + 1;
    total = total + precio;
            
    document.getElementById("articulos").innerText = "Número de articulos: " + no_articulos;
    document.getElementById("total").innerText = "Total a pagar: $" + total;
}