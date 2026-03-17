// src/middlewares/errorHandler. js

// Middleware de error (firma especial Con 4 parametros: err, req, res, next) 
function errorHandler(err, req, res, next) {
// Imprime el error en consola para depuracion
console.error("Error:", err);

// Responde con formato consistente 
res.status(500).json({
     ok: false, 
     error: "Error interno del servidor"
});
}

module.exports = { errorHandler };