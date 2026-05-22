import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Channel Audit Tool – Find & Archive Dead Channels",
  description: "Automatically scan your Slack workspace to identify inactive channels, view last activity dates, member overlap, and get smart recommendations to archive or merge."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b8623dde-a13c-4ad0-9f73-80d80329a253"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
