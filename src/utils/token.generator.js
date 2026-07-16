import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const generarToken = (userDatos) => {
    const payload = {
        id: userDatos._id
    };

    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
}