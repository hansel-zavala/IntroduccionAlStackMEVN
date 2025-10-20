// Importar el módulo Express
const express = require('express');

// Crear una aplicación Express
const app = express();

// Definir el puerto
const PORT = process.env.PORT || 3000;

// Definir ruta base ("/")
app.get('/', (req, res) => {
  res.send('¡Hola desde tu servidor en Node.js con Express!');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
