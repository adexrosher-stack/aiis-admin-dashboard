"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function GeneralTab() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Institution Information</CardTitle>
          <CardDescription>Update your institution&apos;s basic information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="institution-name">Institution Name</Label>
              <Input id="institution-name" defaultValue="African Institute for International Studies" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="institution-short">Short Name/Acronym</Label>
              <Input id="institution-short" defaultValue="AIIS" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="institution-address">Address</Label>
            <Textarea id="institution-address" defaultValue="123 Education Street, Addis Ababa, Ethiopia" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="institution-phone">Phone Number</Label>
              <Input id="institution-phone" defaultValue="+251-111-234567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="institution-email">Email Address</Label>
              <Input id="institution-email" defaultValue="info@aiis.edu" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="institution-website">Website</Label>
            <Input id="institution-website" defaultValue="https://www.aiis.edu" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Academic Calendar</CardTitle>
          <CardDescription>Configure your academic year settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="current-semester">Current Semester</Label>
              <Select defaultValue="fall2023">
                <SelectTrigger id="current-semester">
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fall2023">Fall 2023</SelectItem>
                  <SelectItem value="spring2024">Spring 2024</SelectItem>
                  <SelectItem value="summer2024">Summer 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="academic-year">Academic Year</Label>
              <Select defaultValue="2023-2024">
                <SelectTrigger id="academic-year">
                  <SelectValue placeholder="Select academic year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2022-2023">2022-2023</SelectItem>
                  <SelectItem value="2023-2024">2023-2024</SelectItem>
                  <SelectItem value="2024-2025">2024-2025</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="semester-start">Semester Start Date</Label>
              <Input id="semester-start" type="date" defaultValue="2023-09-01" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester-end">Semester End Date</Label>
              <Input id="semester-end" type="date" defaultValue="2023-12-15" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="registration-open" defaultChecked />
            <Label htmlFor="registration-open">Registration is currently open</Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>Configure global system settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Maintenance Mode</Label>
              <p className="text-sm text-muted-foreground">Put the system in maintenance mode</p>
            </div>
            <Switch id="maintenance-mode" />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Public Website</Label>
              <p className="text-sm text-muted-foreground">Enable or disable the public website</p>
            </div>
            <Switch id="public-website" defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Student Portal</Label>
              <p className="text-sm text-muted-foreground">Enable or disable the student portal</p>
            </div>
            <Switch id="student-portal" defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Faculty Portal</Label>
              <p className="text-sm text-muted-foreground">Enable or disable the faculty portal</p>
            </div>
            <Switch id="faculty-portal" defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>System Backups</Label>
              <p className="text-sm text-muted-foreground">Enable automatic daily backups</p>
            </div>
            <Switch id="system-backups" defaultChecked />
          </div>
        </CardContent>
      </Card>
    </>
  )
}
