const crypto = require("crypto");
const {createUser, findUserByEmail, verifyPassword} = require("../models/user.model");
const tokens = new Map();

const findAllTokens = () => tokens;

function register(req, res) {
    const { email, password } = req.body;
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        password.length < 8
    ) {
        return res.status(400).json({ error: "Email invalide ou mot de passe trop court (8 caractères minimum)." });
    }

    if (findUserByEmail(email)) {
        return res.status(409).json({ error: "Cette adresse email est déjà utilisée." });
    }

    const user = createUser(email, password);
    return res.status(201).json({ message: "Compte créé avec succès.", user });
}

function login(req, res) {
    const { email, password } = req.body;
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({ error: "Email et mot de passe obligatoires." });
    }

    const user = findUserByEmail(email);
    if (!user || !verifyPassword(user, password)) {
        return res.status(401).json({ error: "Identifiants incorrects." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    tokens.set(token, user.id);
    return res.status(200).json({ message: "Connexion réussie.", token, user: { id: user.id, email: user.email }});
}

module.exports = { findAllTokens, register, login };