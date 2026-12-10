const express = require('express');
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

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

function findUserById(id) {
    return users.find(user => user.id === id);
}

function verifyPassword(user, password) {
    return user.password === hashPassword(password);
}

app.listen(port, () => {   
  console.log(`Server running at http://localhost:${port}`); 
});