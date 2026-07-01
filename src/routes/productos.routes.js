import {Router} from 'express';
import {getProductos, getProductosById,postProductos,putProductos,deleteProductos} from '../controllers/productos.controllers.js';

import {Auth} from '../middleware/auth.middleware.js';
const router = Router();

router.get('/', getProductos);
router.get('/:id',Auth,getProductosById);
router.post('/',Auth,postProductos)
router.put('/:id',Auth,putProductos)
router.delete('/:id',Auth,deleteProductos)


export default router; 