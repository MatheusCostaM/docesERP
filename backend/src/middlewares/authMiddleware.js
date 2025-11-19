const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token)
        return res.status(401).json({ error: "Token não fornecido" });

    try {
        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        req.user = decoded; // guarda info do usuário na req
        next();
    } catch (error) {
        return res.status(401).json({ error: "Token inválido" });
    }
};

module.exports = authMiddleware;
