import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

// Our font from DESIGN-SYSTEM.md
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Micromentor – Learn anything in 30 minutes",
  description: "Book quick, cheap sessions with experts from any field.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col bg-[#F8FAFC] text-[#111827]`}>
        <Providers>
          <main className="flex-1">{children}</main>
        </Providers>
      </body>
    </html>
  );
}