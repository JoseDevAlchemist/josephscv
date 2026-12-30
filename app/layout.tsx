import type { Metadata } from "next";
import "@/styles/colors.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joseph Karuga",
  description:
    "I build websites and systems that help businesses sell and stay organised.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
