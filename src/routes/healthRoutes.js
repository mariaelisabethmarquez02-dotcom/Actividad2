// src/routes/healthRoutes.js

const express = require("express"); 
const router = express.Router();

// Importa el controlador health desde controllers require("../controllers/healthController"); const health "
const { health } = require("../controllers/healthControllers");

// Endpoint GET /health 
// En lugar de escribir la lógica aqui, delega al controlador 
router.get("/health", health);

module.exports = router;