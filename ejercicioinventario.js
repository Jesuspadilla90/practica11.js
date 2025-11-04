// Sistema básico de inventario


// Array de objetos con productos
let inventario = [
  { nombre: "Arroz", precio: 1.25, cantidad: 20 },
  { nombre: "Frijoles", precio: 0.90, cantidad: 15 },
  { nombre: "Azúcar", precio: 1.10, cantidad: 0 },
  { nombre: "Aceite", precio: 2.50, cantidad: 10 }
];

// Mostrar productos disponibles
function mostrarDisponibles() {
  console.log("Productos disponibles:");
  inventario.forEach(prod => {
    if (prod.cantidad > 0) {
      console.log(`${prod.nombre} - $${prod.precio} | Stock: ${prod.cantidad}`);
    }
  });
}

// Calcular el valor total del inventario
function calcularValorTotal() {
  let total = 0;
  inventario.forEach(p => {
    total += p.precio * p.cantidad;
  });
  console.log(`\nValor total del inventario: $${total.toFixed(2)}`);
}

// Buscar un producto por nombre
function buscarProducto(nombre) {
  const producto = inventario.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
  if (producto) {
    console.log(`\nProducto encontrado:`);
    console.log(`Nombre: ${producto.nombre}`);
    console.log(`Precio: $${producto.precio}`);
    console.log(`Cantidad: ${producto.cantidad}`);
  } else {
    console.log(`\nEl producto "${nombre}" no está en el inventario.`);
  }
}

// Llamar a las funciones
mostrarDisponibles();
calcularValorTotal();
buscarProducto("Arroz"); // Puedes cambiar el nombre del producto

