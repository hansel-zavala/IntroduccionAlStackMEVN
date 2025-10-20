// Modulo Express
const express = require('express');

// Aplicacion Express
const app = express();

// Puerto
const PORT = process.env.PORT || 3000;

// Ruta base ("/")
app.get('/', (req, res) => {
  res.send('¡Hola desde el servidor en Node.js con Express!');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});
