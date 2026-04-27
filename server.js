const express = require('express');
const app = express();

app.use(express.json());

// Middleware simple (simula autenticación)
app.use((req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({
            status: "error",
            message: "No autorizado"
        });
    }
    next();
});

// Endpoint REST
app.post('/api/chat', (req, res) => {
    const { userId, message } = req.body;

    let response = "";

    if (!message) {
        return res.status(400).json({
            status: "error",
            message: "Mensaje vacío"
        });
    }

    // Lógica simple tipo chatbot
    if (message.toLowerCase().includes("horarios")) {
        response = "Los horarios de atención son de lunes a viernes de 8:00 a.m. a 5:00 p.m.";
    } else if (message.toLowerCase().includes("matrícula")) {
        response = "El proceso de matrícula se realiza en línea desde el portal institucional.";
    } else if (message.toLowerCase().includes("contacto")) {
        response = "Puedes comunicarte al correo soporte@edubot.com.";
    } else {
        response = "Lo siento, no tengo información sobre esa consulta.";
    }

    res.status(200).json({
        status: "success",
        data: {
            response: response
        }
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});