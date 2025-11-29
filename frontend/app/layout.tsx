"use client";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {UrgentNotifications} from "./urgent-notifications";
import {Sidebar} from "@/components/Sidebar";
import {Header} from "@/components/Header";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});


export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pl">
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
            <div className="flex h-screen bg-[#F4F4F6]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />
          <div className="p-4">
        {children}
          </div>
                  <div className="flex-1 overflow-y-auto">

      </div>
              </div>
    </div>
        </body>
        </html>
    );
}
