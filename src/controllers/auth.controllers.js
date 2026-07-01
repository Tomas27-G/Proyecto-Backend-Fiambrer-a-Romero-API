import {generarToken} from '../utils/token.generator.js';

const defaultUser = {
    id: 1,
    name: 'user',
    email: "user@gmail.com",
    password:"StrongPass413"
}


export const login = (req,res) => {
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json(
        {
            message: 'Necesita ingresar un email o contraseña '

        });
    }

    if (email !== defaultUser.email ||password !== defaultUser.password) 
    {
         return res.status(401).json(
        {
            message: 'Falta de credenciales'

        });
    }

    const token = generarToken(defaultUser)

    res.json({
        message: "Login exitoso",
        token
    })
}