import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CartRevive – Recover WooCommerce Abandoned Orders",
  description: "Automatically recover abandoned WooCommerce orders with smart, personalized emails. Boost revenue without lifting a finger."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="be9b8163-4964-4611-a2ff-983731992acb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
