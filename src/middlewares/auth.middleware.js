import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            error: 'Unauthorized',
            mensaje: 'Acceso denegado. No se proporcionó un token de autenticación.'
        });
    } try {
        const secretKey = process.env.JWT_SECRET || 'clave_secreta_default';
        const decoded = jwt.verify(token, secretKey);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            error: 'Forbidden',
            mensaje: 'El token proporcionado no es válido o ha expirado.'
        });
    }
};