import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Aiis Admin Dashboard",
  description: "Institutional Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen p-6">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
