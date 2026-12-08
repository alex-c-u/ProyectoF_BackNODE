import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: 'BadRequest',
            mensaje: 'El usuario y la contraseña son obligatorios.'
        });
    }

    if (username === 'admin' && password === '123456') {
        const secretKey = process.env.JWT_SECRET || 'clave_secreta_default';
        const token = jwt.sign({
            username, role: 'admin'
        },
            secretKey, { expiresIn: '2h' }
        );
        return res.status(200).json({ mensaje: 'Autenticación exitosa', token });
    }

    return res.status(401).json({
        error: 'Unauthorized',
        mensaje: 'Credenciales inválidas. Usuario o contraseña incorrectos.'
    });

});

export default router;