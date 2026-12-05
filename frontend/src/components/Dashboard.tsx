"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
} from "lucide-react";

import api from "../services/api";

interface DashboardProps {
  onExploreAI: () => void;
}

interface Task {
  _id: string;
  status: "pending" | "completed";
}

export default function Dashboard({ onExploreAI }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/api/tasks");
        setTasks(response.data.data);
      } catch (error) {
        console.error("Error fetching dashboard statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const productivity =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "Tasks in your workspace",
      icon: ListTodo,
      iconStyle: "bg-blue-100 text-blue-600",
    },
    {
      title: "Completed",
      value: completedTasks,
      description: "Tasks finished",
      icon: CheckCircle2,
      iconStyle: "bg-green-100 text-green-600",
    },
    {
      title: "Pending",
      value: pendingTasks,
      description: "Tasks remaining",
      icon: Clock3,
      iconStyle: "bg-orange-100 text-orange-600",
    },
    {
      title: "Productivity",
      value: `${productivity}%`,
      description: "Your completion rate",
      icon: TrendingUp,
      iconStyle: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800">
          Your Workspace
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Here's what's happening with your work today.
        </p>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-gray-800">
                    {loading ? "..." : stat.value}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* AI Assistant Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-7 text-white">
        <p className="text-sm font-medium text-indigo-100">
          YOUR PERSONAL AI ASSISTANT
        </p>

        <h2 className="mt-3 text-2xl font-bold">
          What can I help you with today?
        </h2>

        <p className="mt-2 max-w-xl text-sm text-indigo-100">
          Manage your tasks, organize your study schedule, and get
          help with your everyday work using TaskPilot.
        </p>

        <button
          type="button"
          onClick={onExploreAI}
          className="mt-5 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
        >
          Explore AI Assistant
        </button>
      </section>
    </div>
  );
}