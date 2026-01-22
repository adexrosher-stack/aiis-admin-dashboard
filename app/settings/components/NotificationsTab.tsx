"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { fetchSettings, updateSettings } from "@/lib/settings";

export default function NotificationTab() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    email_notifications: false,
    sms_notifications: false,
    push_notifications: false,
  });

  useEffect(() => {
    async function load() {
      const data = await fetchSettings();
      if (data) {
        setForm({
          email_notifications: Boolean(data.email_notifications),
          sms_notifications: Boolean(data.sms_notifications),
          push_notifications: Boolean(data.push_notifications),
        });
      }
      setLoading(false);
    }
    load();
  }, []);

  const handleToggle = (key: string, value: boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const saveChanges = async () => {
    setSaving(true);
    await updateSettings(form);
    setSaving(false);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="space-y-10">
      <div className="border rounded-xl p-6">
        <h2 className="text-lg font-semibold">Notification Preferences</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Choose how you want to be notified.
        </p>

        <div className="space-y-6">
          {/* EMAIL NOTIFICATIONS */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">

                Get updates through email.
              </p>
            </div>
            <Switch
              checked={form.email_notifications}
              onCheckedChange={(v) => handleToggle("email_notifications", v)}
            />
          </div>

          {/* SMS NOTIFICATIONS */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive alerts on your phone.
              </p>
            </div>
            <Switch
              checked={form.sms_notifications}
              onCheckedChange={(v) => handleToggle("sms_notifications", v)}
            />
          </div>

          {/* PUSH NOTIFICATIONS */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Push Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Allow browser and mobile push alerts.
              </p>
            </div>
            <Switch
              checked={form.push_notifications}
              onCheckedChange={(v) => handleToggle("push_notifications", v)}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={saveChanges} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
