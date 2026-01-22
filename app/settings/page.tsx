"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import GeneralTab from "./components/GeneralTab";
import AppearanceTab from "./components/AppearanceTab";
import AccountTab from "./components/AccountTab";
import NotificationsTab from "./components/NotificationsTab";
import SecurityTab from "./components/SecurityTab";
import AcademicTab from "./components/AcademicTab";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* CENTERED CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto space-y-6">

        {/* PAGE HEADING */}
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your system configuration and preferences.
          </p>
        </div>

        {/* WHITE CARD CONTAINER */}
        <div className="bg-white shadow-sm rounded-xl p-6 border">
          <Tabs defaultValue="general" className="w-full">

            {/* TAB BUTTONS */}
            <TabsList className="grid grid-cols-6 w-full mb-6">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="academic">Academic</TabsTrigger>
            </TabsList>

            {/* TAB CONTENT */}
            <TabsContent value="general">
              <GeneralTab />
            </TabsContent>

            <TabsContent value="appearance">
              <AppearanceTab />
            </TabsContent>

            <TabsContent value="account">
              {/* TEMP FIX — Replace with real admin data later */}
              <AccountTab
                adminInfo={{
                  name: "",
                  email: "",
                  role: "",
                  phone: "",
                }}
              />
            </TabsContent>

            <TabsContent value="notifications">
              <NotificationsTab />
            </TabsContent>

            <TabsContent value="security">
              <SecurityTab />
            </TabsContent>

            <TabsContent value="academic">
              <AcademicTab />
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  );
}
