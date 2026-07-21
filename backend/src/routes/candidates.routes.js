const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        mensaje: "Módulo candidatos funcionando"
    });
});

module.exports = router;