import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whisper of Ice - ASMR Experience",
  description: "A delicate frozen rose breaking through ice - Studio ASMR visualization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black">
        {children}
      </body>
    </html>
  );
}
