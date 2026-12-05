"use client";

import {
  LayoutDashboard,
  CheckSquare,
  MessageSquare,
  CalendarDays,
  FolderOpen,
  Settings,
  FileSearch,
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "AI Assistant", icon: MessageSquare },
  { name: "Study Planner", icon: CalendarDays },
  { name: "Research", icon: FileSearch },
  { name: "My Files", icon: FolderOpen },
  { name: "Settings", icon: Settings },
];

export default function Sidebar({
  activeSection,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-white px-5 py-6">

      {/* Logo */}
      <h1 className="mb-10 text-2xl font-bold text-indigo-600">
        TaskPilot<span className="text-gray-800">.</span>
      </h1>

      {/* Navigation */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.name;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onNavigate(item.name)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Card */}
      <div className="mt-auto rounded-xl bg-indigo-50 p-4">
        <p className="text-sm font-semibold text-indigo-700">
          Your personal AI staff
        </p>

        <p className="mt-1 text-xs text-gray-500">
          Organize your work and get things done with TaskPilot.
        </p>
      </div>

    </aside>
  );
}