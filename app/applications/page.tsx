"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import api from "@/lib/api"
import { Application } from "@/lib/applications"
import { ApplicationDetailsModal } from "./components/ApplicationDetailsModal"

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  /* ---------------- Fetch Applications ---------------- */
  const fetchApplications = async () => {
    setLoading(true)
    try {
      const res = await api.get("/admin/applies")
      // Laravel pagination -> data.data
      setApplications(res.data.data)

    } catch (error) {
      console.error("Failed to load applications", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  const handleView = async (application: Application) => {
    try {
      const res = await api.get(`/admin/applies/${application.id}`)
      setSelectedApplication(res.data.application)
      setIsDetailsOpen(true)
    } catch (error) {
      console.error("Failed to load application details", error)
    }
  }

  const handleApprove = async (id: number) => {
    await api.patch(`/admin/applies/${id}/approve`)
    await fetchApplications()
    setIsDetailsOpen(false)
  }

  const handleWaitlist = async (id: number) => {
    await api.patch(`/admin/applies/${id}/waitlist`)
    await fetchApplications()
    setIsDetailsOpen(false)
  }

  const handleReject = async (id: number, reason: string) => {
    await api.patch(`/admin/applies/${id}/reject`, {
      rejection_message: reason,
    })
    await fetchApplications()
    setIsDetailsOpen(false)
  }
  const handleDelete = async (id: number) => {
  await api.delete(`/admin/applies/${id}`)
  await fetchApplications()
  setIsDetailsOpen(false)
}


  /* ---------------- Filters ---------------- */
  const filteredApplications = applications.filter((app) => {
    const q = searchQuery.toLowerCase()

    return (
      `${app.first_name} ${app.last_name}`.toLowerCase().includes(q) ||
      app.email.toLowerCase().includes(q)
    )
  })

  /* ---------------- Stats ---------------- */
  const stats = {
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
    waitlisted: applications.filter((a) => a.status === "waitlisted").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Applications</h1>
        <p className="text-muted-foreground">
          Review and manage admission applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={<Clock className="h-5 w-5 text-yellow-500" />}
          className="bg-yellow-100 p-4 rounded-xl shadow-md"
        />
        <StatCard
          title="Approved"
          value={stats.approved}
          icon={<CheckCircle className="h-5 w-5 text-green-500" />}
          className="bg-green-100 p-4 rounded-xl shadow-md"
        />
        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={<XCircle className="h-5 w-5 text-red-500" />}
          className="bg-red-100 p-4 rounded-xl shadow-md"
        />
        <StatCard
          title="Waitlisted"
          value={stats.waitlisted}
          icon={<AlertCircle className="h-5 w-5 text-orange-500" />}
          className="bg-orange-100 p-4 rounded-xl shadow-md"
        />
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4 flex gap-2 rounded-lg">
          <Input
            placeholder="Search by name, ID, or email"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-full"
          />
          <Button variant="outline" className="rounded-full">
            <Search className="h-5 w-5" />
          </Button>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
          <CardDescription>
            Showing {filteredApplications.length} applications
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table className="table-auto">
            <TableHeader>
              <TableRow>
                <TableHead>Application ID</TableHead>
                <TableHead>Applicant</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10">
                    Loading applications...
                  </TableCell>
                </TableRow>
              ) : (
                filteredApplications.map((app) => (
                  <TableRow
                    key={app.id}
                    className={`hover:bg-gray-50 ${
                      app.status === "pending"
                        ? "bg-yellow-50"
                        : app.status === "approved"
                        ? "bg-green-50"
                        : app.status === "rejected"
                        ? "bg-red-50"
                        : "bg-orange-50"
                    }`}
                  >
                    <TableCell>{app.id}</TableCell>
                    <TableCell>
                      <span>{app.first_name} {app.last_name}</span>
                      <div className="text-sm text-muted-foreground">{app.email}</div>
                    </TableCell>
                    <TableCell>{app.program}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          app.status === "rejected"
                            ? "destructive"
                            : app.status === "pending"
                            ? "secondary"
                            : "outline"
                        }
                        className={
                          app.status === "approved"
                            ? "bg-green-500 text-white"
                            : app.status === "waitlisted"
                            ? "border-amber-500 text-amber-600"
                            : ""
                        }
                      >
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{app.submitted_at ? new Date(app.submitted_at).toLocaleDateString() : "-"}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleView(app)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>

        <CardFooter />
      </Card>

      {/* Details Modal */}
      <ApplicationDetailsModal
        open={isDetailsOpen}
        application={selectedApplication}
        onClose={() => setIsDetailsOpen(false)}
        onApprove={handleApprove}
        onWaitlist={handleWaitlist}
        onReject={handleReject}
        onDelete={handleDelete}
      />
    </div>
  )
}

/* ---------------- Helper ---------------- */
function StatCard({
  title,
  value,
  icon,
  className,
}: {
  title: string
  value: number
  icon: React.ReactNode
  className: string
}) {
  return (
    <Card className={`shadow-sm ${className}`}>
      <CardHeader className="flex flex-row justify-between items-center pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}
