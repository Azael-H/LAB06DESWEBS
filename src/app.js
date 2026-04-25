import express from "express";
import dotenv from "dotenv";
import conectarDB from "./config/db.js";
import productoRoutes from "./routes/productoRoutes.js";

dotenv.config({ path: "./.env" });

const app = express();

// conectar BD
conectarDB();

// middlewares
app.use(express.json());

// rutas
app.use("/api/productos", productoRoutes);

// puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
    console.log("URI:", process.env.MONGO_URI);