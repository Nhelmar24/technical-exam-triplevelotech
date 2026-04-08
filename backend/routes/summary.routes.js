const express = require("express");
const router = express.Router();

// YOU ARE MISSING THIS LINE:
const summaryController = require("../controllers/summary.controller");

// This matches your route requirements
router.get("/", summaryController.getSummary);

module.exports = router;