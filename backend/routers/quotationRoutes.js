const express = require("express");
const router = express.Router();

const {
  createQuotation,
  getQuotations
} = require("../Controller/quotationController");

const adminAuth = require("../middleware/adminAuth");

router.post("/", createQuotation);

router.get("/", adminAuth, getQuotations);

module.exports = router;