const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Conexión a MongoDB
mongoose.connect("mongodb://francisco24533_db_user:12345@ac-egin6j7-shard-00-00.019vy7y.mongodb.net:27017,ac-egin6j7-shard-00-01.019vy7y.mongodb.net:27017,ac-egin6j7-shard-00-02.019vy7y.mongodb.net:27017/?ssl=true&replicaSet=atlas-10koc7-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.log("Error de conexión:", err));

// 🧱 Modelo de datos
const Producto = mongoose.model("Producto", {
  nombre: String,
  precio: Number
});

// 🏠 1. RUTA PRINCIPAL (Para ver el "Hola mundo" en el navegador)
app.get("/", (req, res) => {
  res.send("<h1>Hola mundo</h1><p>El servidor está funcionando correctamente.</p>");
});

// 📦 2. OBTENER PRODUCTOS (GET)
app.get("/productos", async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).send("Error al obtener productos");
  }
});

// ➕ 3. CREAR PRODUCTO (POST)
app.post("/productos", async (req, res) => {
  try {
    const nuevo = new Producto(req.body);
    await nuevo.save();
    res.json(nuevo);
  } catch (error) {
    res.status(500).send("Error al guardar el producto");
  }
});

// 🚀 Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en: http://localhost:3000");
});