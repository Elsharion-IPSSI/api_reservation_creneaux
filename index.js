const express = require('express');
const slotsRoutes = require('./src/routes/slots.routes');
const authRoutes = require("./src/routes/auth.routes");
const authenticate = require("./src/middlewares/auth.middleware");
const errorHandler = require('./src/middlewares/error.middleware');
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

// Routes
app.use("/authenticate", authRoutes);
app.use("/slots", authenticate, slotsRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Route introuvable." });
});

app.use(errorHandler);

app.listen(port, () => {   
  console.log(`Server running at http://localhost:${port}`); 
});