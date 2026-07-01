import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productosRoutes from "./src/routes/productos.routes.js";
import authLogin from "./src/routes/auth.routes.js"

dotenv.config();
const app = express();

app.use(express.json())

app.use(cors());

app.get("/", (req, res) => {
  res.send(`
    <h1>API de Quesería</h1>
    <p>Servidor funcionando correctamente</p>
  `);
});

app.use("/api/productosQ", productosRoutes);
app.use("/api/auth",authLogin)

app.use((req, res) => {
    res.status(404).json({
        message: "Not Found"
    });
}) 
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})