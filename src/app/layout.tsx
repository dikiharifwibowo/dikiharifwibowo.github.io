import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dikih Arif Wibowo — Forward Deployed Engineer",
  description:
    "Forward Deployed Engineer at DANA Indonesia, focused on bridging product needs and hands-on delivery.",
  openGraph: {
    title: "Dikih Arif Wibowo — Forward Deployed Engineer",
    description:
      "Product engineering work, cross-stack delivery, experience, and ways to connect.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
