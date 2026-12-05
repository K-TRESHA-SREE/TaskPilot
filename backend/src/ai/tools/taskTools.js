const { tool } = require("@langchain/core/tools");
const { z } = require("zod");
const Task = require("../../models/Task");

const getTasksTool = tool(
  async () => {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return JSON.stringify(tasks);
  },
  {
    name: "get_tasks",
    description: "Retrieve all existing tasks.",
    schema: z.object({}),
  }
);

const createTaskTool = tool(
  async ({ title, description, subject, dueDate, priority }) => {
    const task = await Task.create({
      title,
      description,
      subject,
      dueDate,
      priority,
    });

    return JSON.stringify({
      success: true,
      task,
    });
  },
  {
    name: "create_task",
    description: "Create a new task.",
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      subject: z.string().optional(),
      dueDate: z.string().optional(),
      priority: z.enum(["low", "medium", "high"]),
    }),
  }
);

const updateTaskTool = tool(
  async ({ id, status, priority }) => {
    const task = await Task.findByIdAndUpdate(
      id,
      { status, priority },
      { new: true, runValidators: true }
    );

    return JSON.stringify({
      success: !!task,
      task,
    });
  },
  {
    name: "update_task",
    description: "Update an existing task's status or priority.",
    schema: z.object({
      id: z.string(),
      status: z.enum(["pending", "completed"]).optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
    }),
  }
);

const deleteTaskTool = tool(
  async ({ id }) => {
    const task = await Task.findByIdAndDelete(id);

    return JSON.stringify({
      success: !!task,
      message: task ? "Task deleted successfully" : "Task not found",
    });
  },
  {
    name: "delete_task",
    description: "Delete an existing task using its MongoDB ID.",
    schema: z.object({
      id: z.string(),
    }),
  }
);

module.exports = [
  getTasksTool,
  createTaskTool,
  updateTaskTool,
  deleteTaskTool,
];