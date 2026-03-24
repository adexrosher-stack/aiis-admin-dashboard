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
      // Refetch admin data to get the latest photo URL
      const updatedData = await fetchAdminInfo();
      setFormData(updatedData);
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
                formData.photo_url 
                  ? `${formData.photo_url}?t=${Date.now()}`
                  : `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'Admin')}&background=e2e8f0&color=64748b&size=96`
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
