import {generarToken} from '../utils/token.generator.js';
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import { createUsers,verificarUsers } from '../models/User.js';
// const defaultUser = {
//     id: 1,
//     name: 'user',
//     email: "user@gmail.com",
//     password:"StrongPass413"
// }


export const login = async (req,res) => {
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json(
        {
            message: 'Necesita ingresar un email o contraseña '

        });
    }
    
     const user = await verificarUsers(email)

    if (!user) {
        return res.status(401).json(
        {
            message: 'Credenciales inválidas'

        });
    
    }

    const validPassword = await bcrypt.compare(password,user.password)
    if(!validPassword){
        return res.status(401).json(
        {
            message: 'Credenciales inválidas'
        });
    }
    
  const token = generarToken(user)
   res.json({
      message: "Login exitoso",
      token
   })
}

export const register = async(req,res) => {
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(422).json(
        {
            message: 'Email y contraseña necesarios'
        });
    }

    const existUser = await verificarUsers(email)

    if (existUser) {
        return res.status(409).json({message: "Usuario ya existente"})
    }

    const passwordHash = await bcrypt.hash(password,9)

    const user = await createUsers(email,passwordHash) 

    if (!user) {
        return res.sendStatus(500)
    }

    res.status(201).json({id: user.id, email: user.email})
}