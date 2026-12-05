const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  uploadPDF,
  askPDF,
} = require("../controllers/researchController");

// Upload PDF and extract text
router.post("/upload", upload.single("file"), uploadPDF);

// Ask questions about uploaded PDF
router.post("/ask", upload.single("file"), askPDF);

module.exports = router;