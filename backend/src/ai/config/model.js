const { ChatOpenAI } = require("@langchain/openai");

const model = new ChatOpenAI({
  model: process.env.NVIDIA_MODEL,
  apiKey: process.env.NVIDIA_API_KEY,
  temperature: 1,
  maxTokens: 4096,
  configuration: {
    baseURL: process.env.NVIDIA_BASE_URL,
  },
});

module.exports = model;