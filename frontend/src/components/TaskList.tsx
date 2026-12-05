"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Trash2,
  CheckCircle2,
} from "lucide-react";

import api from "../services/api";

interface Task {
  _id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string | null;
  priority: "low" | "medium" | "high";
  status: "pending" | "completed";
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setError("");

      const response = await api.get("/api/tasks");

      setTasks(response.data.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setError("Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleComplete = async (id: string) => {
    try {
      await api.put(`/api/tasks/${id}`, {
        status: "completed",
      });

      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
      setError("Unable to update task.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/tasks/${id}`);

      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      setError("Unable to delete task.");
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading tasks...</p>;
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Upcoming Tasks
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage and track your tasks.
        </p>
      </div>

      {error && (
        <p className="mb-4 text-sm text-red-500">{error}</p>
      )}

      {tasks.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          No tasks yet. Create your first task!
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <h3
                  className={`font-medium ${
                    task.status === "completed"
                      ? "text-gray-400 line-through"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {task.subject || "General"}
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={14} />

                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No due date"}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={14} />

                    {task.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    task.priority === "high"
                      ? "bg-red-50 text-red-600"
                      : task.priority === "medium"
                        ? "bg-orange-50 text-orange-600"
                        : "bg-green-50 text-green-600"
                  }`}
                >
                  {task.priority}
                </span>

                {task.status !== "completed" && (
                  <button
                    onClick={() => handleComplete(task._id)}
                    title="Mark as completed"
                    className="text-green-600 hover:text-green-700"
                  >
                    <CheckCircle2 size={19} />
                  </button>
                )}

                <button
                  onClick={() => handleDelete(task._id)}
                  title="Delete task"
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={19} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}