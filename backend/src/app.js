const express = require("express");

const app = express();

const rutas = require("./routes");

const PORT = 3000;

app.use(express.json());

app.use("/api", rutas);

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});