import {Router} from 'express';
import {login,register} from '../controllers/auth.controllers.js'
const router = Router();

router.post("/login", login); 

router.post("/registro",register); 

export default router;
