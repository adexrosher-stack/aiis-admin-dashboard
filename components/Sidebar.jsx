"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Users,
  Building,
  ClipboardList,
  Megaphone,
  Newspaper,
  FileBarChart,
  FlaskConical,
  HelpCircle,
  Settings,
  LogOut,
  Wallet,
  UserSquare,
} from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: GraduationCap },
  { href: "/faculty", label: "Faculty", icon: Users },
  { href: "/Lecturer", label: "Lecturer", icon: Users },
  { href: "/departments", label: "Departments", icon: Building },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/applications", label: "Applications", icon: ClipboardList },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
  { href: "/boardmember", label: "Board Members", icon: UserSquare },
  { href: "/posts", label: "Content Management", icon: Newspaper },
  { href: "/research-publications", label: "Research", icon: FlaskConical },
  { href: "/reports", label: "Reports", icon: FileBarChart },
  { href: "/financials", label: "Financials", icon: Wallet },
  { href: "/helpdesk", label: "Help Desk", icon: HelpCircle },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const path = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // 🔐 Clear auth data
    localStorage.removeItem("admin_token");

    // (optional) also clear axios header if you set it globally
    // delete api.defaults.headers.common.Authorization;

    // 🚀 Redirect to login
    router.replace("/login");
  };

  return (
    <aside className="bg-white shadow rounded-2xl p-4 w-64 flex flex-col border border-gray-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-orange-500 text-white rounded-lg flex items-center justify-center font-bold">
          AI
        </div>
        <div>
          <p className="font-semibold">Admin Panel</p>
          <p className="text-xs text-gray-500">Super Admin</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            path === href || (href !== "/" && path.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                active
                  ? "bg-orange-500 text-white font-medium"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-2 text-red-600 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
