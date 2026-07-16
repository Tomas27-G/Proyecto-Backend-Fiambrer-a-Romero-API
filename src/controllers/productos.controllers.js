
import {obtenerProductos,obtenerProductoPorId, crearProductos,actualizarProducto,eliminarProducto} from '../models/Productos.js';
export const getProductosById = async (req, res) => {
    const {id} = req.params;

    const producto = await obtenerProductoPorId(id)

    if (!producto) {
     return res.status(404).json({
      message: "Producto no encontrado",
    });
    }

    res.json(producto)
}

export const getProductos = async (req, res) => {
    const productos = await obtenerProductos();
    res.json(productos);
}

export const postProductos = async (req,res) => {
    const{name,price,stock,description} = req.body;
    if (!name || !price || !stock || !description) {
    return res.status(400).json({
      message: "Faltan datos obligatorios",
    });
  }

  const nuevoProducto = await crearProductos({
    name,
    price,
    stock,
    description
  })

  res.status(201).json(nuevoProducto)

}

export const putProductos = async (req,res) => {
    const {id} = req.params;
    const {name,price,stock,description} = req.body;
    if (!name || !price || !stock || !description) {
     return res.status(400).json({
      message: "Faltan datos obligatorios",
    });
  }

  const productoActualizado = await actualizarProducto(id,{
    name,
    price,
    stock,
    description
  })
 if (!productoActualizado) {
    return res.status(404).json({message:"El producto no encontrado"})
 }
  res.json(productoActualizado)
}

export const deleteProductos = async(req,res) => {
    const {id} = req.params;
   const deletedProductos = await eliminarProducto(id)

   if (!deletedProductos) {
     return res.status(404).json({
      message: "Producto no encontrado",
    });
    }

  res.json({
    message: "Producto eliminado",
    product: deletedProductos[0],
  });



}