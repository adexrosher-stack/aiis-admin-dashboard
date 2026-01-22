"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import {
  fetchAdminInfo,
  updateAdminInfo,
  updateAdminPhoto,
  AdminInfo,
} from "@/lib/account";

export default function AccountTab() {
  const [formData, setFormData] = useState<AdminInfo>({
    name: null,
    email: "",
    phone: "",
    role: "Admin",
    photo_url: null,
  });

  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ---------- Load Admin ---------- */
  useEffect(() => {
    fetchAdminInfo()
      .then(setFormData)
      .catch(() => toast.error("Failed to load profile"));
  }, []);

  /* ---------- Save Profile ---------- */
  const handleSave = async () => {
    setLoading(true);
    try {
      await updateAdminInfo(formData);
      toast.success("Profile updated");
    } catch {
      toast.error("Update failed");
    }
    setLoading(false);
  };

  /* ---------- Upload Photo ---------- */
  const handlePhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const res = await updateAdminPhoto(file);
      setFormData((prev) => ({
        ...prev,
        photo_url: res.photo_url,
      }));
      toast.success("Photo updated");
    } catch {
      toast.error("Photo upload failed");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Profile</CardTitle>
        <CardDescription>
          Manage your personal information
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex gap-6 items-start">
          {/* -------- Profile Photo -------- */}
          <div className="relative w-24 h-24 rounded-full overflow-hidden bg-slate-200">
            <Image
              src={
                formData.photo_url ||
                "/placeholder.svg?height=96&width=96&text=ET"
              }
              alt="Profile"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            hidden
            accept="image/*"
            onChange={handlePhotoChange}
          />

          {/* -------- Form -------- */}
          <div className="flex-1 space-y-4">
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Change Photo
            </Button>

            <div>
              <Label>Full Name</Label>
              <Input
                value={formData.name || ""}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                value={formData.email || ""}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div>
              <Label>Phone</Label>
              <Input
                value={formData.phone || ""}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <Button onClick={handleSave} disabled={loading} className="w-full">
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
