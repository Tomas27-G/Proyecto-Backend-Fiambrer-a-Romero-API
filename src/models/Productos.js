import db from "../config/firebase.js";
import { collection, addDoc,getDocs, doc, getDoc, updateDoc,deleteDoc } from "firebase/firestore";
const productosCollection = collection(db, "Productos");

export const obtenerProductos = async () => {
    const snapshot = await getDocs(productosCollection);

    const productos = [];

    snapshot.forEach((doc) => {
        productos.push({ id: doc.id, ...doc.data() });
    });

    return productos;
}

export const obtenerProductoPorId = async (id) => {
    const productoRef = doc(productosCollection,id)

    const snapshot = await getDoc(productoRef)

    if (!snapshot.exists()) {
        return null
    }

    return {
        id:snapshot.id,
        ...snapshot.data()
    }
}

export const crearProductos = async (producto) => {
    const productoRef = await addDoc(productosCollection,producto)

    return{
        id:productoRef.id,
        ...producto
    }
}

export const actualizarProducto = async (id,producto) => {
    const productoRef = doc(productosCollection,id)

    const snapshot = await getDoc(productoRef)

    if (!snapshot.exists()) {
        return null
    }

    await updateDoc(productoRef,producto)

    return {
        id: id,
        ...producto
    }
}

export const eliminarProducto = async (id) => {
    const productoRef = doc(productosCollection,id)

    const snapshot = await getDoc(productoRef)

    if (!snapshot.exists()) {
        return null
    }
    await deleteDoc(productoRef)

    return {
        id: snapshot.id,
        ...snapshot.data()
    }
}