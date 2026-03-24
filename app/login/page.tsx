"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { adminLogin, forgotPassword } from "@/lib/admin";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const DARK_ORANGE = "#EA580C";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authChecking, setAuthChecking] = useState(false); // new: prevents flash

  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState(false);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);

  /* ---------------- LOGIN ---------------- */
  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();  // Prevents default form submission behavior

  console.log("Form submission started");  // Debugging log

  setError("");  // Reset error message
  setIsLoading(true);  // Show loading state

  try {
    console.log("Calling adminLogin...");

    // Attempt login
    await adminLogin({ email, password });

    console.log("Login successful");  // Debugging log

    // Show loading overlay while we transition
    setAuthChecking(true);  // Set auth checking to true

    // Redirect after successful login
    console.log("Redirecting to dashboard...");
    router.push("/dashboard");  // Using client-side navigation
    
  } catch (err: unknown) {
    console.log("Login error:", err);  // Debugging log to catch errors

    const axiosError = err as {
      response?: {
        status?: number;
        data?: {
          message?: string;
          errors?: Record<string, string[]>;
        };
      };
    };

    // Handle error responses from the API
    if (axiosError?.response?.status === 401) {
      setError("Invalid email or password. Please try again.");
    } else if (axiosError?.response?.status === 422 && axiosError.response.data?.errors) {
      const messages = Object.values(axiosError.response.data.errors).flat();
      setError(messages[0] || "Validation error – check your input.");
    } else if (axiosError?.response?.data?.message) {
      setError(axiosError.response.data.message);
    } else {
      setError("Something went wrong. Please check your connection and try again.");
    }
  } finally {
    setIsLoading(false);  // Reset loading state once request completes
    setAuthChecking(false); // Ensure UI recovers if redirect doesn't happen
    console.log("Form submission complete");  // Debugging log
  }
}

  /* ---------------- FORGOT PASSWORD ---------------- */
  async function handleForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    setForgotPasswordError("");
    setForgotPasswordSuccess(false);
    setForgotPasswordLoading(true);

    try {
      await forgotPassword(forgotPasswordEmail);
      setForgotPasswordSuccess(true);
      setForgotPasswordEmail("");

      setTimeout(() => {
        setForgotPasswordOpen(false);
        setForgotPasswordSuccess(false);
      }, 3000);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setForgotPasswordError(
        error?.response?.data?.message ||
          "Failed to send reset email. Please try again."
      );
    } finally {
      setForgotPasswordLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-12 relative">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Sign in to access the administrative panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading || authChecking}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                  disabled={isLoading || authChecking}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={isLoading || authChecking}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-7 0-11-7-11-7a18.728 18.728 0 012.223-3.163M6.2 6.2A9.966 9.966 0 0112 5c7 0 11 7 11 7a18.727 18.727 0 01-2.075 2.987M3 3l18 18"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-sm font-medium hover:underline"
                  style={{ color: DARK_ORANGE }}
                  disabled={isLoading || authChecking}
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || authChecking}
              className="w-full h-12 rounded-lg font-semibold text-white"
              style={{ backgroundColor: DARK_ORANGE }}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              Enter your email address and we’ll send you a reset link.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleForgotPassword} className="space-y-4">
            <Input
              type="email"
              placeholder="Email address"
              value={forgotPasswordEmail}
              onChange={(e) => setForgotPasswordEmail(e.target.value)}
              required
              disabled={forgotPasswordLoading || forgotPasswordSuccess}
            />

            {forgotPasswordError && (
              <p className="text-sm text-red-600">{forgotPasswordError}</p>
            )}

            {forgotPasswordSuccess && (
              <p className="text-sm text-green-600">
                Reset email sent successfully
              </p>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForgotPasswordOpen(false)}
                className="px-4 py-2 border rounded-lg"
                disabled={forgotPasswordLoading || forgotPasswordSuccess}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={forgotPasswordLoading || forgotPasswordSuccess}
                className="px-4 py-2 text-white rounded-lg"
                style={{ backgroundColor: DARK_ORANGE }}
              >
                {forgotPasswordLoading ? "Sending..." : "Send Link"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Full-screen loading overlay during auth transition */}
      {(isLoading || authChecking) && (
        <div className="fixed inset-0 bg-white/80 flex items-center justify-center z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-lg font-medium text-gray-700">Authenticating...</p>
          </div>
        </div>
      )}
    </div>
  );
}