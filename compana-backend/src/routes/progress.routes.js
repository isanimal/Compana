const express = require("express");

const progressController = require("../controllers/progress.controller");
const validateProgressRequest = require("../middleware/validate-progress-request");

const router = express.Router();

router.post("/", validateProgressRequest, progressController.saveProgress);

module.exports = router;
