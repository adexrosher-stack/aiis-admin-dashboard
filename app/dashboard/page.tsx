"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { getCurrentAdmin } from "@/lib/admin";
import axiosBase from "@/lib/axios";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

/* ---------- Theme ---------- */
const ACCENT = "#EA580C";
const CARD_CLASS =
  "bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all";

/* ---------- Types ---------- */
interface SummaryData {
  totals: {
    students: number;
    faculty: number;
    departments: number;
    courses: number;
    applications: number;
  };
  financial: {
    income: number;
    expenses: number;
    balance: number;
  };
  applications: {
    accepted: number;
    pending: number;
    rejected: number;
  };
}

interface Application {
  id: string;
  name: string;
  program?: string;
  status?: string;
  date?: string;
}

interface RecentData {
  applications: Application[];
}

/* ---------- Status Badge ---------- */
function StatusBadge({ status }: { status?: string }) {
  const base =
    "px-2.5 py-1 rounded-full text-xs font-medium capitalize";

  const styles: Record<string, string> = {
    accepted: "bg-green-100 text-green-700",
    pending: "bg-orange-100 text-orange-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={`${base} ${styles[status ?? "pending"]}`}>
      {status ?? "pending"}
    </span>
  );
}

/* ---------- Stat Card ---------- */
function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className={`${CARD_CLASS} p-5`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-gray-900">
            {value}
          </div>
        </div>
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: `${ACCENT}20` }}
        >
          <div className="w-2 h-6 rounded" style={{ background: ACCENT }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function DashboardPage() {
  const router = useRouter();

  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [recent, setRecent] = useState<RecentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  /* ---------- Load Data ---------- */
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      // Prevent multiple loads
      if (!mounted) return;
      
      console.log("Dashboard: NEW CODE LOADING - This should appear!");
      
      try {
        console.log("Dashboard: Loading data...");
        
        // Test with token authentication
        console.log("Dashboard: Testing token authentication...");
        try {
          const testRes = await axiosBase.get("/api/dashboard/summary");
          console.log("Dashboard: Token auth successful", testRes.data);
          setSummary(testRes.data.data);
        } catch (testErr) {
          console.log("Dashboard: Token auth failed", (testErr as any)?.response?.status, (testErr as any)?.response?.statusText);
          throw testErr;
        }
        
        // Only try recent if summary worked
        try {
          const recentRes = await axiosBase.get("/api/dashboard/recent");
          console.log("Dashboard: Recent data successful", recentRes.data);
          setRecent(recentRes.data.data);
        } catch (recentErr) {
          console.log("Dashboard: Recent data failed", (recentErr as any)?.response?.status, (recentErr as any)?.response?.statusText);
          // Don't throw, just continue without recent data
        }

      } catch (err) {
        console.error("Dashboard error details:", {
          message: (err as any).message,
          status: (err as any)?.response?.status,
          statusText: (err as any)?.response?.statusText,
          data: (err as any)?.response?.data,
          config: (err as any)?.config,
          // Check if cookies are being sent
          withCredentials: (err as any)?.config?.withCredentials,
          // Check what cookies are available
          documentCookie: typeof document !== 'undefined' ? document.cookie : 'N/A',
          // Check request headers
          headers: (err as any)?.config?.headers
        });
        
        // If we get 401, redirect to login
        if ((err as any)?.response?.status === 401) {
          console.log("Dashboard: 401 Unauthorized - redirecting to login");
          router.push("/login");
          return;
        } 
        console.log("Dashboard: Non-401 error - not redirecting");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [router]);

  /* ---------- Charts ---------- */
  const barData = summary
    ? [
        { label: "Income", value: summary.financial.income },
        { label: "Expenses", value: summary.financial.expenses },
        { label: "Balance", value: summary.financial.balance },
      ]
    : [];

  const pieData = summary
    ? [
        { name: "Accepted", value: summary.applications.accepted, color: "#16a34a" },
        { name: "Pending", value: summary.applications.pending, color: "#ea580c" },
        { name: "Rejected", value: summary.applications.rejected, color: "#ef4444" },
      ]
    : [];

  /* ---------- Render ---------- */
  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Overview of institution performance and recent activity
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Input
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="max-w-xs"
          />
          <Button variant="outline">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Students" value={loading ? "..." : summary?.totals.students ?? 0} />
        <StatCard label="Faculty" value={loading ? "..." : summary?.totals.faculty ?? 0} />
        <StatCard label="Departments" value={loading ? "..." : summary?.totals.departments ?? 0} />
        <StatCard label="Applications" value={loading ? "..." : summary?.totals.applications ?? 0} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${CARD_CLASS} p-5`}>
          <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill={ACCENT} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`${CARD_CLASS} p-5`}>
          <h3 className="text-lg font-semibold mb-4">Applications Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={80} label>
                {pieData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ✅ Enhanced Recent Applications */}
      <div className={`${CARD_CLASS} p-6`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Applications
          </h3>

          <Button
            variant="ghost"
            size="sm"
            className="text-orange-600 hover:text-orange-700"
            onClick={() => router.push("/applications")}
          >
            View all →
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-gray-500 border-b">
                <th className="pb-3">Applicant</th>
                <th className="pb-3">Program</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Date</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {recent?.applications?.length ? (
                recent.applications.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50 transition">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-sm font-semibold text-orange-700">
                        {a.name?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {a.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          #{a.id}
                        </div>
                      </div>
                    </td>

                    <td className="py-4 text-gray-700">
                      {a.program ?? "—"}
                    </td>

                    <td className="py-4">
                      <StatusBadge status={a.status} />
                    </td>

                    <td className="py-4 text-gray-500">
                      {a.date
                        ? new Date(a.date).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="py-4 text-right">
                     <Button
  size="sm"
  variant="outline"
  onClick={() => router.push("/applications")}
>
  View
</Button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-gray-400"
                  >
                    No recent applications
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
