const { generateAIResponse } = require("../services/aiService");

const chatWithAssistant = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const reply = await generateAIResponse(message, history);

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("AI Assistant Error:", error.message);

    res.status(500).json({
      success: false,
      message: "AI response generation failed",
      error: error.message,
    });
  }
};

module.exports = { chatWithAssistant };