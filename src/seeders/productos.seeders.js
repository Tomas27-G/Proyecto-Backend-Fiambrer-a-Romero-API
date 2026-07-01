import db from "../config/firebase.js";
import { collection, addDoc } from "firebase/firestore";

const productosCollection = collection(db, "Productos");

const productos = [
  {
    name: "Queso Cremoso",
    description: "Queso fresco de pasta blanda, suave y untable, ideal para sándwiches",
    price: 4500,
    stock: 25
  },
  {
    name: "Queso Reggianito",
    description: "Queso de pasta dura, sabor intenso y picante, perfecto para rallar",
    price: 8900,
    stock: 15
  },
  {
    name: "Queso Provolone",
    description: "Queso semiduro ahumado, ideal para provoleta a la parrilla",
    price: 7200,
    stock: 18
  },
  {
    name: "Queso de Cabra",
    description: "Queso artesanal de leche de cabra, textura cremosa y sabor suave",
    price: 9800,
    stock: 10
  },
  {
    name: "Queso Azul",
    description: "Queso con vetas de moho azul, sabor fuerte y picante",
    price: 11500,
    stock: 8
  },
  {
    name: "Queso Sardo",
    description: "Queso de pasta semidura, sabor suave a salado, ideal para tabla",
    price: 6300,
    stock: 20
  },
  {
    name: "Mozzarella Fresca",
    description: "Queso fresco elaborado por hilado, ideal para pizzas y ensaladas caprese",
    price: 5200,
    stock: 30
  },
  {
    name: "Queso Gouda",
    description: "Queso semiduro de origen holandés, sabor suave y ligeramente dulce",
    price: 7800,
    stock: 12
  }
];

const crearProductos = async () => {
    try {
      for (const producto of productos) {
        await addDoc(productosCollection, producto);
      }
    }
    catch (error) {
        console.error("Error al insertar productos:", error);
    }
}

crearProductos();