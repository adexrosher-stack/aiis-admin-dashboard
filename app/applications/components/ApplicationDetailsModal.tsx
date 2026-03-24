"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Application } from "@/lib/applications"
import { CheckCircle, XCircle, Clock, FileText, Mail, User, GraduationCap, FolderOpen, Users } from "lucide-react"
import { motion } from "framer-motion"

interface Props {
  open: boolean
  onClose: () => void
  application: Application | null
  onApprove: (id: number) => void
  onWaitlist: (id: number) => void
  onReject: (id: number, reason: string) => void
  onDelete: (id: number) => void
}

export function ApplicationDetailsModal({
  open,
  onClose,
  application,
  onApprove,
  onWaitlist,
  onReject,
  onDelete,
}: Props) {
  const [rejectionReason, setRejectionReason] = useState("")

  if (!application) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[92vw] max-w-6xl min-w-[320px] rounded-2xl shadow-2xl p-0 overflow-hidden">

        {/* HEADER */}
        <DialogHeader className="px-6 py-5 bg-gradient-to-r from-primary/10 to-muted border-b">
          <DialogTitle className="text-2xl font-bold tracking-tight">
            Application Overview
          </DialogTitle>
          <DialogDescription className="text-sm flex items-center gap-2">
            <User className="h-4 w-4" />
            {application.first_name} {application.last_name} • {application.program}
            <Badge variant="outline" className="ml-auto capitalize">
              {application.status}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        {/* BODY */}
        <div className="p-6 space-y-6">
          <Tabs defaultValue="details">
            <TabsList className="grid grid-cols-4 gap-2 bg-muted p-2 rounded-xl">
              <TabsTrigger value="details" className="rounded-lg flex gap-2">
                <User className="h-4 w-4" /> Details
              </TabsTrigger>
              <TabsTrigger value="education" className="rounded-lg flex gap-2">
                <GraduationCap className="h-4 w-4" /> Education
              </TabsTrigger>
              <TabsTrigger value="documents" className="rounded-lg flex gap-2">
                <FolderOpen className="h-4 w-4" /> Documents
              </TabsTrigger>
              <TabsTrigger value="references" className="rounded-lg flex gap-2">
                <Users className="h-4 w-4" /> References
              </TabsTrigger>
            </TabsList>

            {/* DETAILS */}
            <TabsContent value="details">
              <AnimatedCard>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Info label="Email" value={application.email} />
                  <Info label="Phone" value={application.phone || "-"} />
                  <Info label="Gender" value={application.gender || "-"} />
                  <Info label="Campus" value={application.campus || "-"} />
                  <Info
                    label="Submitted"
                    value={formatDate(application.submitted_at)}
                  />
                </div>
              </AnimatedCard>
            </TabsContent>

            {/* EDUCATION */}
            <TabsContent value="education">
              {application.educations?.length ? (
                <div className="space-y-4">
                  {application.educations.map((edu, i) => (
                    <AnimatedCard key={i}>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <Info label="Institution" value={edu.institution} />
                        <Info label="Degree" value={edu.degree} />
                        <Info label="Field" value={edu.field_of_study || "-"} />
                        <Info label="GPA" value={edu.gpa || "-"} />
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              ) : (
                <EmptyState text="No education records found." />
              )}
            </TabsContent>

            {/* DOCUMENTS */}
            <TabsContent value="documents">
              {application.documents?.length ? (
                <div className="space-y-3">
                  {application.documents.map((doc, i) => (
                    <AnimatedCard key={i}>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 font-medium">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          {doc.name}
                        </div>

                        {doc.url && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={doc.url} target="_blank">
                              View File
                            </a>
                          </Button>
                        )}
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              ) : (
                <EmptyState text="No documents uploaded." />
              )}
            </TabsContent>

            {/* REFERENCES */}
            <TabsContent value="references">
              {application.references?.length ? (
                <div className="space-y-4">
                  {application.references.map((ref, i) => (
                    <AnimatedCard key={i}>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <Info label="Name" value={ref.name} />
                        <Info label="Email" value={ref.email || "-"} />
                        <Info label="Relationship" value={ref.relationship || "-"} />
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              ) : (
                <EmptyState text="No references provided." />
              )}
            </TabsContent>
          </Tabs>

          {/* ACTIONS */}
          {application.status === "pending" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border bg-muted/40 p-5 space-y-4"
            >
              <Textarea
                placeholder="Enter rejection reason (required for reject)"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />

              <div className="grid sm:grid-cols-3 gap-3">
                <Button
                  className="bg-green-500 hover:bg-green-600"
                  onClick={() => onApprove(application.id)}
                >
                  <CheckCircle className="h-4 w-4 mr-2" /> Approve
                </Button>

                <Button
                  variant="outline"
                  className="border-amber-500 text-amber-600"
                  onClick={() => onWaitlist(application.id)}
                >
                  <Clock className="h-4 w-4 mr-2" /> Waitlist
                </Button>

                <Button
                  variant="destructive"
                  disabled={!rejectionReason.trim()}
                  onClick={() => onReject(application.id, rejectionReason)}
                >
                  <XCircle className="h-4 w-4 mr-2" /> Reject
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* FOOTER */}
       <DialogFooter className="px-6 py-4 bg-muted/50 flex justify-between">
  {/* LEFT SIDE */}
  <div className="flex gap-2">
    <Button
      variant="destructive"
      onClick={() => {
        if (confirm("Are you sure you want to delete this application? This can be restored later.")) {
          onDelete(application.id)
        }
      }}
    >
      <XCircle className="h-4 w-4 mr-2" />
      Delete Application
    </Button>

   <Button variant="outline" asChild className="flex items-center gap-2">
  <a
    href={`mailto:${application.email}?subject=${encodeURIComponent(
      "Regarding Your Application"
    )}&body=${encodeURIComponent(
      `Hello ${application.first_name},\n\nWe are contacting you regarding your application for ${application.program}.\n\nBest regards,\nAdmissions Office`
    )}`}
  >
    <Mail className="h-4 w-4" /> Contact Applicant
  </a>
</Button>

  </div>

  {/* RIGHT SIDE */}
  <Button variant="outline" onClick={onClose}>
    Close
  </Button>
</DialogFooter>

      </DialogContent>
    </Dialog>
  )
}

/* ---------------- UI Helpers ---------------- */

function AnimatedCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="p-4 bg-background border rounded-2xl shadow-sm"
    >
      {children}
    </motion.div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center border-b pb-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  )
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="text-center py-10 text-muted-foreground">
      {text}
    </div>
  )
}

function formatDate(date?: string | null) {
  return date ? new Date(date).toLocaleDateString() : "-"
}
