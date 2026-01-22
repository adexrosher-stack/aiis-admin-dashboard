"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
  fetchSettings,
  updateSettings,
  SecuritySettings,
} from "@/lib/settings";

export default function SecurityTab() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<SecuritySettings>({
    two_factor_enabled: false,
    login_alerts: false,
  });

  useEffect(() => {
    async function load() {
      const data = await fetchSettings();
      setForm({
        two_factor_enabled: data.two_factor_enabled ?? false,
        login_alerts: data.login_alerts ?? false,
      });
      setLoading(false);
    }
    load();
  }, []);

  const handleChange = <K extends keyof SecuritySettings>(
    key: K,
    value: SecuritySettings[K]
  ) => {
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
      {/* SECURITY SETTINGS */}
      <div className="border rounded-xl p-6">
        <h2 className="text-lg font-semibold">Security Settings</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Manage login security, alerts, and authentication preferences
        </p>

        {/* Two Factor */}
        <div className="flex items-center justify-between py-3 border-b">
          <div>
            <Label className="font-medium">Two-Factor Authentication</Label>
            <p className="text-sm text-muted-foreground">
              Require additional verification during login.
            </p>
          </div>

          <Switch
            checked={form.two_factor_enabled}
            onCheckedChange={(v) =>
              handleChange("two_factor_enabled", v)
            }
          />
        </div>

        {/* Login Alerts */}
        <div className="flex items-center justify-between py-3">
          <div>
            <Label className="font-medium">Login Alerts</Label>
            <p className="text-sm text-muted-foreground">
              Get notifications when a login occurs.
            </p>
          </div>

          <Switch
            checked={form.login_alerts}
            onCheckedChange={(v) => handleChange("login_alerts", v)}
          />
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
