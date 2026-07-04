const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Permitir que el frontend acceda a la API
app.use(cors());
app.use(express.json());

// Datos de prueba (en memoria)
let tareas = [
    { id: 1, texto: "Investigar sobre servidores en la nube" },
    { id: 2, texto: "Desplegar la API en Railway" },
    { id: 3, texto: "Desplegar el Frontend en Vercel" }
];

// Ruta para obtener las tareas
app.get('/api/tareas', (req, res) => {
    res.json(tareas);
});

// Ruta para agregar una nueva tarea
app.post('/api/tareas', (req, res) => {
    const nuevaTarea = {
        id: tareas.length + 1,
        texto: req.body.texto
    };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
