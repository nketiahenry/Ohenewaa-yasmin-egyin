import type { Metadata } from "next";
import "./globals.css";
import AOSProvider from "./components/AOSProvider";

export const metadata: Metadata = {
  title: "Ohenewaa Yasmin",
  description: "Official Website of Ohenewaa Yasmin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AOSProvider />
        {children}
      </body>
    </html>
  );
}