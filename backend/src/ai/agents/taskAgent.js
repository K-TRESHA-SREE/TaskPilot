const {
  StateGraph,
  MessagesAnnotation,
  START,
} = require("@langchain/langgraph");

const { ToolNode, toolsCondition } = require("@langchain/langgraph/prebuilt");

const {
  SystemMessage,
} = require("@langchain/core/messages");

const model = require("../config/model");
const taskTools = require("../tools/taskTools");

const modelWithTools = model.bindTools(taskTools);

const callModel = async (state) => {
  const response = await modelWithTools.invoke(state.messages);

  return {
    messages: [response],
  };
};

const taskAgentGraph = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addNode("tools", new ToolNode(taskTools))
  .addEdge(START, "agent")
  .addConditionalEdges("agent", toolsCondition)
  .addEdge("tools", "agent")
  .compile();

const runTaskAgent = async (message) => {
  const result = await taskAgentGraph.invoke({
    messages: [
      new SystemMessage(
        `You are TaskPilot's Task Management Agent.

You can:
1. Retrieve tasks using get_tasks.
2. Create tasks using create_task.
3. Update tasks using update_task.
4. Delete tasks using delete_task.

Always retrieve existing tasks before updating or deleting.
Identify the correct task using its MongoDB ID.
If the task is ambiguous, ask the user which task they mean.
Never claim an operation succeeded unless the tool confirms it.

Be friendly and concise.`
      ),
      { role: "user", content: message },
    ],
  });

  const lastMessage = result.messages[result.messages.length - 1];

  return typeof lastMessage.content === "string"
    ? lastMessage.content
    : lastMessage.content.map((part) => part.text || "").join("");
};

module.exports = runTaskAgent;