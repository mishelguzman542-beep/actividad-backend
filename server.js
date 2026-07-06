const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let tareas = [
    { id: 1, texto: "Investigar sobre servidores en la nube" },
    { id: 2, texto: "Desplegar la API en Railway" },
    { id: 3, texto: "Desplegar el Frontend en Vercel" }
];

app.get('/api/tareas', (req, res) => {
    res.json(tareas);
});

app.post('/api/tareas', (req, res) => {
    const nuevaTarea = {
        id: Date.now(), // Usamos Date.now() para generar IDs únicos estables
        texto: req.body.texto
    };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

// === NUEVA RUTA AGREGADA PARA ELIMINAR ===
app.delete('/api/tareas/:id', (req, res) => {
    const idEliminar = parseInt(req.params.id);
    tareas = tareas.filter(tarea => tarea.id !== idEliminar);
    res.status(200).json({ mensaje: "Tarea eliminada correctamente" });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
