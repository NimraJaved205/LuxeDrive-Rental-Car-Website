"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: "📊" },
    { name: "Add Car", path: "/admin/add-car", icon: "➕" },
    { name: "Manage Cars", path: "/admin/manage-cars", icon: "🚗" },
    { name: "Manage Bookings", path: "/admin/manage-bookings", icon: "📅" },
  ];

  return (
    <div className="flex min-h-screen bg-[#070714]">
      {/* Sidebar - top-20 ka matlab hai Header ke neeche se start ho (80px approx) */}
      <aside className="w-64 bg-[#070714] border-r border-white/10 p-6 fixed h-[calc(100vh-80px)] top-15 left-0 z-40 overflow-y-auto">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                pathname === item.path
                  ? "bg-blue-600 text-white"
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content - pt-20 taake content header ke peeche na chhup jaye */}
      <main className="flex-1 ml-64 p-10 pt-12 min-h-screen">
        {children}
      </main>
    </div>
  );
}