import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[10];
    if (!token) {
        return res.status(401).json({
            error: 'Unauthorized',
            mensaje: 'Acceso denegado. No se proporcionó un token de autenticación.'
        });
    } try {
        const secretKey = process.env.JWT_SECRET || 'clave_secreta_default';
        const decoded = jwt.verify(token, secretKey);
        req.user = decoded; next();
    } catch (error) {
        // Si el token es inválido o expiró (403 Forbidden)
        return res.status(403).json({
            error: 'Forbidden',
            mensaje: 'El token proporcionado no es válido o ha expirado.'
        });
    }
};