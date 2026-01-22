"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sun, Moon, Laptop } from "lucide-react"
import { Label } from "@/components/ui/label"

export default function AppearanceTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Theme Preferences</CardTitle>
        <CardDescription>Customize the look and feel of the dashboard</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Color Theme</Label>
          <div className="grid grid-cols-3 gap-4">
            <Button variant="outline" className="flex flex-col items-center justify-center h-24 p-4 border-primary">
              <Sun className="h-8 w-8 mb-2" />
              <span>Light</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center justify-center h-24 p-4">
              <Moon className="h-8 w-8 mb-2" />
              <span>Dark</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center justify-center h-24 p-4">
              <Laptop className="h-8 w-8 mb-2" />
              <span>System</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
