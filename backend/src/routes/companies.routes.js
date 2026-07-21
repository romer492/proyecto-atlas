const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        mensaje: "Módulo empresas funcionando"
    });
});

module.exports = router;