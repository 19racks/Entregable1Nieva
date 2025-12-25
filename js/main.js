console.log("Simulador iniciado");

// productos
const productos = ["Coca Cola", "Galletitas", "Pochoclos"];
const precios = [1200, 300, 500];

// Variables para la compra
let carrito = [];
let total = 0;

// productos en la consola
console.log("Lista de productos:");
for (let i = 0; i < productos.length; i++) {
  console.log((i + 1) + " - " + productos[i] + " $ " + precios[i]);
}

// ---------------- FUNCIONES ----------------

// prompt para pedirle al usuario que elija un producto
function pedirOpcion() {
  let opcion = prompt(
    "Bienvenido a la tienda\n" +
    "Elegí un producto escribiendo el número:\n" +
    "1 - Coca Cola\n" +
    "2 - Galletitas\n" +
    "3 - Pochoclos\n" +
    "0 - Salir"
  );

  return opcion;
}

// Función de agregar productos al carrit o
function procesarCompra(opcion) {
  opcion = parseInt(opcion);

  if (opcion >= 1 && opcion <= 3) {
    carrito.push(productos[opcion - 1]);
    total = total + precios[opcion - 1];
    alert("Agregaste " + productos[opcion - 1] + " al carrito");
    return true;
  } else if (opcion === 0) {
    alert("Saliendo de la tienda");
    return false;
  } else {
    alert("Opcion incorrecta");
    return true;
  }
}

// mostrar resumen de la compra
function mostrarResumen() {
  alert(
    "Compra finalizada\n\n" +
    "Productos comprados:\n" +
    carrito.join(", ") +
    "\n\nTotal a pagar: $" + total
  );

  console.log("Carrito final:", carrito);
  console.log("Total a pagar: $" + total);
}

// Base del programa

let seguirComprando = true;

while (seguirComprando) {
  let opcion = pedirOpcion();

  if (opcion === null) {
    break;
  }

  seguirComprando = procesarCompra(opcion);

  if (seguirComprando) {
    seguirComprando = confirm("¿Queres agregar otro producto?");
  }
}

mostrarResumen();
