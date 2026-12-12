const crypto = require("crypto");
const users = [];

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

module.exports = { createUser, findUserByEmail, verifyPassword };