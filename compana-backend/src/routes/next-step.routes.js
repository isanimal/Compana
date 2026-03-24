const express = require("express");

const nextStepController = require("../controllers/next-step.controller");
const validateNextStepRequest = require("../middleware/validate-next-step-request");

const router = express.Router();

router.post("/", validateNextStepRequest, nextStepController.generateNextStep);

module.exports = router;
