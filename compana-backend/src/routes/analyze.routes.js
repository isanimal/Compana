const express = require("express");

const analyzeController = require("../controllers/analyze.controller");
const validateAnalyzeRequest = require("../middleware/validate-analyze-request");

const router = express.Router();

router.post("/", validateAnalyzeRequest, analyzeController.analyze);

module.exports = router;
