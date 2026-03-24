const express = require("express");

const analyzeRoutes = require("./analyze.routes");
const healthRoutes = require("./health.routes");
const nextStepRoutes = require("./next-step.routes");
const progressRoutes = require("./progress.routes");

const router = express.Router();

router.use("/health", healthRoutes);
router.use("/analyze", analyzeRoutes);
router.use("/next-step", nextStepRoutes);
router.use("/progress", progressRoutes);

module.exports = router;
