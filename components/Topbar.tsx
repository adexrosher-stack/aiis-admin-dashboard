"use client";

import { Bell, Settings, LogOut, User } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

// Temporarily removed imports to prevent CORS errors
// import {
//   getUnreadNotifications,
//   markNotificationAsRead,
//   Notification,
// } from "@/lib/notifications";

import { fetchAdminInfo, AdminInfo } from "@/lib/account";

interface Notification {
  id: string;
  title: string;
  message: string;
  is_read: boolean;
}

export default function Topbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  
  // Initialize with null to properly fetch admin data
  const [admin, setAdmin] = useState<AdminInfo | null>(null);

  const notifRef = useRef<HTMLDivElement>(null);


  
  /* ---------- Load Admin ---------- */
  useEffect(() => {
    fetchAdminInfo()
      .then(setAdmin)
      .catch(() => {
        // Set fallback admin data if fetch fails
        setAdmin({
          name: "Admin User",
          email: "admin@example.com",
          photo_url: null,
        });
      });
  }, []);


  /* ---------- Load Notifications ---------- */
  useEffect(() => {
    // No API calls for now
  }, []);

  /* ---------- Close Notifications ---------- */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAsRead = async (id: string) => {
    // Temporarily disabled to prevent API calls
    // await markNotificationAsRead(id);
    // setNotifications((prev) => prev.filter((n) => n.id !== id));
    // setUnreadCount((prev) => Math.max(prev - 1, 0));
  };

  // Always render the topbar now that we have a default admin

  return (
    <header className="bg-white shadow-sm rounded-2xl px-6 py-3 flex justify-between items-center border border-gray-100 relative">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="text-xl font-bold text-gray-800">
          AIIS Admin Dashboard
        </div>
        <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
          Admin Panel
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 relative">
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative p-2 rounded-full hover:bg-gray-100 transition"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white shadow-lg rounded-xl border z-50">
              <div className="px-4 py-3 border-b font-medium">
                Notifications
              </div>

              <div className="px-4 py-3 max-h-60 overflow-y-auto">
                {notifications.length === 0 && (
                  <p className="text-xs text-gray-400">
                    No new notifications
                  </p>
                )}

                <ul className="space-y-2">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className="flex justify-between items-center bg-gray-50 rounded-lg px-3 py-2"
                    >
                      <span className="text-sm">{n.message}</span>
                      <button
                        onClick={() => markAsRead(n.id)}
                        className="text-xs text-blue-500"
                      >
                        Mark as read
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen((p) => !p)}
            className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden bg-orange-500 text-white flex items-center justify-center font-bold">
              {admin?.photo_url ? (
                <Image
                  src={`${admin.photo_url}?t=${Date.now()}`}
                  alt="Admin"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                admin?.name?.charAt(0).toUpperCase() || "A"
              )}
            </div>

            <span className="text-sm font-medium text-gray-700">
              {admin?.name || "Admin"}
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white shadow-lg rounded-xl border z-50">
 <Link
  href="/settings/account"
  onClick={() => setProfileOpen(false)}
  className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50"
>
  <User size={16} /> Profile
</Link>


              <Link
                href="/settings"
                className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50"
              >
                <Settings size={16} /> Settings
              </Link>

              <Link
              href="/login"
              className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <LogOut size={16} /> Logout
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
