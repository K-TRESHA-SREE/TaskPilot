"use client";

import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";
import Research from "../components/Research";
import AIAssistant from "../components/AIAssistant";
import StudyPlanner from "../components/StudyPlanner";
import MyFiles from "../components/MyFiles";
import Settings from "../components/Settings";

export default function Home() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [refreshTasks, setRefreshTasks] = useState(0);

  const handleTaskAdded = () => {
    setRefreshTasks((previous) => previous + 1);
  };

  // Dashboard content
  const renderDashboard = () => (
    <>
      <Dashboard
        onExploreAI={() => setActiveSection("AI Assistant")}
      />

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            Manage Your Tasks
          </h2>

          <AddTask onTaskAdded={handleTaskAdded} />
        </div>

        <TaskList key={refreshTasks} />
      </section>
    </>
  );

  // My Tasks content
  const renderTasks = () => (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            My Tasks
          </h2>

          <p className="mt-1 text-gray-500">
            Manage your assignments and deadlines.
          </p>
        </div>

        <AddTask onTaskAdded={handleTaskAdded} />
      </div>

      <TaskList key={refreshTasks} />
    </section>
  );

  // Section navigation
  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return renderDashboard();

      case "My Tasks":
        return renderTasks();

      case "Research":
        return <Research />;

      case "AI Assistant":
        return <AIAssistant />;

      case "Study Planner":
        return <StudyPlanner />;

      case "My Files":
        return <MyFiles />;

      case "Settings":
        return <Settings />;

      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Dynamic Content */}
        <div className="flex-1 space-y-8 overflow-y-auto p-6 md:p-8">
          {renderContent()}
        </div>

      </main>
    </div>
  );
}