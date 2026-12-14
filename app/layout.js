import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "Mahnoor Nadeem – Full Stack Software Engineer",
  description:
    "Portfolio of Mahnoor Nadeem, a full stack software engineer in Lahore building .NET back ends, React interfaces and retail system integrations.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
