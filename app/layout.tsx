import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase:new URL("https://dsp25scm14k.github.io/_dev_Apple_JavaServerEngineerASE/"),
  title:"Dev Kumar | Java Distributed Systems Engineer",
  description:"Dev Kumar builds secure, high-performance Java services, global messaging platforms, and distributed data systems.",
  openGraph:{title:"Dev Kumar | Quietly powering every delivery",description:"Java services, distributed data, secure messaging, and production ownership.",images:["/og.png"]},
  twitter:{card:"summary_large_image",title:"Dev Kumar | Quietly powering every delivery",description:"Java services, distributed data, secure messaging, and production ownership.",images:["/og.png"]},
  icons: {
    icon: "/_dev_Apple_JavaServerEngineerASE/favicon.svg",
    shortcut: "/_dev_Apple_JavaServerEngineerASE/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
