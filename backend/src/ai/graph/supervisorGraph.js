const { Annotation, StateGraph, START, END } = require("@langchain/langgraph");
const model = require("../config/model");

const TaskState = Annotation.Root({
  message: Annotation(),
  category: Annotation(),
  reply: Annotation(),
});

const supervisor = async (state) => {
  const response = await model.invoke([
    {
      role: "system",
      content: `You are TaskPilot's supervisor.
Classify the user's request into exactly one category:
- task: assignments, deadlines, to-do lists and task management
- study: study plans, exam preparation and learning schedules
- research: research, document analysis and PDF questions
- general: coding questions, general questions and everything else

Return ONLY one word: task, study, research, or general.`,
    },
    {
      role: "user",
      content: state.message,
    },
  ]);

  const category = String(response.content).trim().toLowerCase();

  return {
    category: ["task", "study", "research", "general"].includes(category)
      ? category
      : "general",
  };
};

const createAgent = (role) => async (state) => {
  const response = await model.invoke([
    {
      role: "system",
      content: `You are TaskPilot's ${role} assistant.
Help the student with clear, practical and accurate answers.
Do not claim to have performed actions you have not performed.`,
    },
    {
      role: "user",
      content: state.message,
    },
  ]);

  const reply =
    typeof response.content === "string"
      ? response.content
      : response.content.map((part) => part.text || "").join("");

  return { reply };
};

const runTaskAgent = require("../agents/taskAgent");

const taskAgent = async (state) => {
  const reply = await runTaskAgent(state.message);
  return { reply };
};

const runStudyAgent = require("../agents/studyAgent");

const studyAgent = async (state) => {
  const reply = await runStudyAgent(state.message);
  return { reply };
};

const runResearchAgent = require("../agents/researchAgent");

const researchAgent = async (state) => {
  const reply = await runResearchAgent(state.message);
  return { reply };
};

const generalAgent = createAgent("General");

const graph = new StateGraph(TaskState)
  .addNode("supervisor", supervisor)
  .addNode("taskAgent", taskAgent)
  .addNode("studyAgent", studyAgent)
  .addNode("researchAgent", researchAgent)
  .addNode("generalAgent", generalAgent)
  .addEdge(START, "supervisor")
  .addConditionalEdges("supervisor", (state) => {
    const routes = {
      task: "taskAgent",
      study: "studyAgent",
      research: "researchAgent",
      general: "generalAgent",
    };

    return routes[state.category] || "generalAgent";
  })
  .addEdge("taskAgent", END)
  .addEdge("studyAgent", END)
  .addEdge("researchAgent", END)
  .addEdge("generalAgent", END)
  .compile();

module.exports = graph;