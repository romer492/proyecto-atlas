const express = require("express");

const router = express.Router();

const usersRoutes = require("./users.routes");
const jobsRoutes = require("./jobs.routes");
const companiesRoutes = require("./companies.routes");
const candidatesRoutes = require("./candidates.routes");


router.use("/users", usersRoutes);
router.use("/jobs", jobsRoutes);
router.use("/companies", companiesRoutes);
router.use("/candidates", candidatesRoutes);


module.exports = router;