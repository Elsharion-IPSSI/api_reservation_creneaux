const express = require('express');
const crypto = require("crypto");
const slotsRoutes = require('./src/routes/slots.routes'); // AJOUT
const errorHandler = require('./src/middlewares/error.middleware'); // AJOUT
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

// Data 
const users = [];
const tokens = new Map();

// Middleware Auth
function authenticate(req, res, next) {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authentification requise." });
    }

    const token = authorization.substring(7);
    const userId = tokens.get(token);
    if (!userId) {
        return res.status(401).json({ error: "Token invalide." });
    }
     
    req.userId = userId;
    next();
}

// User
function hashPassword(password) {
    return crypto.createHash("sha256").update(password).digest("hex");
}

function createUser(email, password) {
    const user = { id: crypto.randomUUID(), email, password: hashPassword(password) };
    users.push(user);
    return { id: user.id, email: user.email };
}

function findUserByEmail(email) {
    return users.find(user => user.email === email);
}

function verifyPassword(user, password) {
    return user.password === hashPassword(password);
}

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

// Routes
app.post("/register", register);
app.post("/login", login);
app.use("/slots", authenticate, slotsRoutes); // AJOUT

app.use((req, res) => {
    res.status(404).json({ error: "Route introuvable." });
});

app.use(errorHandler); // AJOUT

app.listen(port, () => {   
  console.log(`Server running at http://localhost:${port}`); 
});