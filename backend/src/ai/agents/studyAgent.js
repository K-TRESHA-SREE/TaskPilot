const model = require("../config/model");

const runStudyAgent = async (message) => {
  const response = await model.invoke([
    {
      role: "system",
      content: `You are TaskPilot's Study Planner Agent.

Your responsibilities:
1. Create daily and weekly study plans.
2. Organize subjects according to difficulty and priority.
3. Prepare exam revision schedules.
4. Divide large topics into manageable sessions.
5. Include breaks and revision time.
6. Adapt schedules to the student's available hours.

Rules:
- Ask for missing information when necessary.
- Use tables for study schedules.
- Keep plans realistic and practical.
- Prioritize upcoming examinations.
- Never invent exam dates or available study hours.`,
    },
    {
      role: "user",
      content: message,
    },
  ]);

  if (typeof response.content === "string") {
    return response.content;
  }

  return response.content
    .map((part) => part.text || "")
    .join("");
};

module.exports = runStudyAgent;