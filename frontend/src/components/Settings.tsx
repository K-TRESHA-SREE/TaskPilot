"use client";

import { useEffect, useState } from "react";
import { User, Bell, Palette, Shield, Save, RotateCcw } from "lucide-react";

export default function Settings() {
  const [name, setName] = useState("TaskPilot User");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("Light");
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("taskpilot_settings");

    if (saved) {
      const settings = JSON.parse(saved);
      setName(settings.name ?? "TaskPilot User");
      setEmail(settings.email ?? "");
      setTheme(settings.theme ?? "Light");
      setNotifications(settings.notifications ?? true);
      setReminders(settings.reminders ?? true);
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem(
      "taskpilot_settings",
      JSON.stringify({
        name,
        email,
        theme,
        notifications,
        reminders,
      })
    );

    setMessage("Settings saved successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const resetSettings = () => {
    setName("TaskPilot User");
    setEmail("");
    setTheme("Light");
    setNotifications(true);
    setReminders(true);
    localStorage.removeItem("taskpilot_settings");
    setMessage("Settings reset successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your TaskPilot preferences.
        </p>
      </div>

      {message && (
        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {/* Profile */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <User className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-gray-900">Profile</h2>
            <p className="text-sm text-gray-500">Your personal information</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Display Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border p-3 text-sm outline-none focus:border-blue-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border p-3 text-sm outline-none focus:border-blue-500"
              placeholder="Enter your email"
            />
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Bell className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-gray-900">Notifications</h2>
            <p className="text-sm text-gray-500">
              Manage your notification preferences
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800">Notifications</p>
              <p className="text-sm text-gray-500">
                Enable application notifications
              </p>
            </div>
            <Toggle checked={notifications} onChange={setNotifications} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800">Task Reminders</p>
              <p className="text-sm text-gray-500">
                Enable task reminder preferences
              </p>
            </div>
            <Toggle checked={reminders} onChange={setReminders} />
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Palette className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-gray-900">Appearance</h2>
            <p className="text-sm text-gray-500">
              Choose your preferred theme
            </p>
          </div>
        </div>

        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="w-full rounded-lg border bg-white p-3 text-sm outline-none focus:border-blue-500 sm:w-1/2"
        >
          <option value="Light">Light</option>
          <option value="Dark">Dark</option>
          <option value="System">System Default</option>
        </select>

        <p className="mt-2 text-xs text-gray-400">
          Theme selection is saved as a preference; visual theme switching is
          not implemented yet.
        </p>
      </section>

      {/* Privacy */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Shield className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-gray-900">Privacy & Security</h2>
            <p className="text-sm text-gray-500">
              Your API keys are kept on the backend and should never be stored
              in frontend settings.
            </p>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={saveSettings}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Save size={17} />
          Save Changes
        </button>

        <button
          onClick={resetSettings}
          className="flex items-center gap-2 rounded-lg border bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <RotateCcw size={17} />
          Reset
        </button>
      </div>
    </div>
  );
}