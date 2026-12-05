const model = require("../config/model");

const runResearchAgent = async (message, documentText = "") => {
  const response = await model.invoke([
    {
      role: "system",
      content: `You are TaskPilot's Research Assistant.

Your responsibilities:
1. Answer questions using uploaded PDF documents.
2. Summarize document contents.
3. Explain complex concepts simply.
4. Extract important information.

Rules:
- Prioritize the uploaded document.
- Never invent information.
- If the answer is not in the document, say so.
- Use headings and bullet points where appropriate.`,
    },
    {
      role: "user",
      content: `DOCUMENT:
${documentText.slice(0, 25000)}

QUESTION:
${message}`,
    },
  ]);

  return typeof response.content === "string"
    ? response.content
    : response.content.map((part) => part.text || "").join("");
};

module.exports = runResearchAgent;