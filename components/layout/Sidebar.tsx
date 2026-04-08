import {
  LayoutDashboard,
  Users,
  BarChart3,
  CheckSquare,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">
      <h1 className="text-2xl font-bold mb-10 text-blue-400">
        FlowCRM
      </h1>

      <nav className="space-y-4">
        <div className="flex items-center gap-3 hover:text-blue-400 cursor-pointer transition">
          <LayoutDashboard size={18} />
          <p>Dashboard</p>
        </div>

        <div className="flex items-center gap-3 hover:text-blue-400 cursor-pointer transition">
          <Users size={18} />
          <p>Leads</p>
        </div>

        <div className="flex items-center gap-3 hover:text-blue-400 cursor-pointer transition">
          <BarChart3 size={18} />
          <p>Analytics</p>
        </div>

        <div className="flex items-center gap-3 hover:text-blue-400 cursor-pointer transition">
          <CheckSquare size={18} />
          <p>Tasks</p>
        </div>

        <div className="flex items-center gap-3 hover:text-blue-400 cursor-pointer transition">
          <Settings size={18} />
          <p>Settings</p>
        </div>
      </nav>
    </aside>
  );
}