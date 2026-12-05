const { extractPDFText } = require("../services/pdfService");
const runResearchAgent = require("../ai/agents/researchAgent");

// Upload and extract PDF
const uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    const result = await extractPDFText(req.file.buffer);

    if (!result.text.trim()) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in this PDF.",
      });
    }

    res.status(200).json({
      success: true,
      filename: req.file.originalname,
      pages: result.pages,
      extractedText: result.text,
    });
  } catch (error) {
    console.error("PDF Upload Error:", error.message);

    res.status(500).json({
      success: false,
      message: "PDF processing failed.",
      error: error.message,
    });
  }
};

// Ask questions about PDF
const askPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question.",
      });
    }

    const result = await extractPDFText(req.file.buffer);

    if (!result.text.trim()) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in this PDF.",
      });
    }

    const answer = await runResearchAgent(
      question,
      result.text
    );

    res.status(200).json({
      success: true,
      filename: req.file.originalname,
      answer,
    });
  } catch (error) {
    console.error("PDF Question Error:", error.message);

    res.status(500).json({
      success: false,
      message: "PDF analysis failed.",
      error: error.message,
    });
  }
};

module.exports = { uploadPDF, askPDF };