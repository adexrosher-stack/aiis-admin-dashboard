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

/* ---------------- Types ---------------- */
interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  total: number
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const [currentPage, setCurrentPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [total, setTotal] = useState(0)

  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  /* ---------------- Fetch Applications ---------------- */
  const fetchApplications = async (page = 1) => {
    setLoading(true)
    try {
      const res = await api.get(`/admin/applies?page=${page}`)

      const paginated: PaginatedResponse<Application> =
        res.data.data

      setApplications(paginated.data)
      setCurrentPage(paginated.current_page)
      setLastPage(paginated.last_page)
      setTotal(paginated.total)
    } catch (error) {
      console.error("Failed to load applications", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications(1)
  }, [])

  /* ---------------- Actions ---------------- */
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
    await fetchApplications(currentPage)
    setIsDetailsOpen(false)
  }

  const handleWaitlist = async (id: number) => {
    await api.patch(`/admin/applies/${id}/waitlist`)
    await fetchApplications(currentPage)
    setIsDetailsOpen(false)
  }

  const handleReject = async (id: number, reason: string) => {
    await api.patch(`/admin/applies/${id}/reject`, {
      message: reason,
    })
    await fetchApplications(currentPage)
    setIsDetailsOpen(false)
  }

  /* ---------------- Filters (page-local) ---------------- */
  const filteredApplications = applications.filter((app) => {
    const q = searchQuery.toLowerCase()
    return (
      `${app.first_name} ${app.last_name}`
        .toLowerCase()
        .includes(q) || app.email.toLowerCase().includes(q)
    )
  })

  /* ---------------- Page-only Stats ---------------- */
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
        <StatCard title="Pending" value={stats.pending} icon={<Clock className="h-5 w-5 text-yellow-500" />} />
        <StatCard title="Approved" value={stats.approved} icon={<CheckCircle className="h-5 w-5 text-green-500" />} />
        <StatCard title="Rejected" value={stats.rejected} icon={<XCircle className="h-5 w-5 text-red-500" />} />
        <StatCard title="Waitlisted" value={stats.waitlisted} icon={<AlertCircle className="h-5 w-5 text-orange-500" />} />
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4 flex gap-2">
          <Input
            placeholder="Search by name or email (current page)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="outline">
            <Search className="h-5 w-5" />
          </Button>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
          <CardDescription>
            Showing {filteredApplications.length} of {total} applications
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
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
        className="hover:bg-muted/50 transition-colors"
      >
        <TableCell>{app.id}</TableCell>

        <TableCell>
          <div>{app.first_name} {app.last_name}</div>
          <div className="text-sm text-muted-foreground">
            {app.email}
          </div>
        </TableCell>

        <TableCell>{app.program}</TableCell>

        {/* ✅ Colored Status Badge */}
        <TableCell>
          <Badge
            className={
              app.status === "approved"
                ? "bg-green-500 text-white hover:bg-green-600"
                : app.status === "rejected"
                ? "bg-red-500 text-white hover:bg-red-600"
                : app.status === "waitlisted"
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }
          >
            {app.status}
          </Badge>
        </TableCell>

        <TableCell>
          {new Date(app.submitted_at).toLocaleDateString()}
        </TableCell>

        <TableCell className="text-right">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleView(app)}
          >
            View details
          </Button>
        </TableCell>
      </TableRow>
    ))
  )}
</TableBody>

          </Table>
        </CardContent>

        {/* Pagination */}
        <CardFooter className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {lastPage}
          </span>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => fetchApplications(currentPage - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage === lastPage}
              onClick={() => fetchApplications(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </CardFooter>
      </Card>

      {/* Details Modal */}
      <ApplicationDetailsModal
        open={isDetailsOpen}
        application={selectedApplication}
        onClose={() => setIsDetailsOpen(false)}
        onApprove={handleApprove}
        onWaitlist={handleWaitlist}
        onReject={handleReject}
      />
    </div>
  )
}

/* ---------------- Helper ---------------- */
function StatCard({
  title,
  value,
  icon,
}: {
  title: string
  value: number
  icon: React.ReactNode
}) {
  return (
    <Card>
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
