const { findAllTokens } = require("../controllers/auth.controller");

function authenticate(req, res, next) {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authentification requise." });
    }

    const token = authorization.substring(7);
    let tokens = findAllTokens();
    const userId = tokens.get(token);
    if (!userId) {
        return res.status(401).json({ error: "Token invalide." });
    }
     
    req.userId = userId;
    next();
}

module.exports = authenticate;