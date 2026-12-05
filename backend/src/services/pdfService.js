const pdfParse = require("pdf-parse");

const extractPDFText = async (buffer) => {
  try {
    const data = await pdfParse(buffer);

    return {
      success: true,
      text: data.text,
      pages: data.numpages,
    };
  } catch (error) {
    throw new Error(`PDF extraction failed: ${error.message}`);
  }
};

module.exports = { extractPDFText };