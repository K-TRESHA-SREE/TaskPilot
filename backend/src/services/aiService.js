const supervisorGraph = require("../ai/graph/supervisorGraph");

const generateAIResponse = async (message) => {
  const result = await supervisorGraph.invoke({
    message,
    category: "",
    reply: "",
  });

  return result.reply;
};

module.exports = { generateAIResponse };