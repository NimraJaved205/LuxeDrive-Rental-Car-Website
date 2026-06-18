"use client"; // URL detect karne ke liye client component zaroori hai

import "./globals.css";
import AuthProvider from "./components/AuthProvider";
import Header from "./components/Header";
import Footer from "./components/FooterS";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  
  // Check karein ke URL admin se shuru ho raha hai ya nahi
  const isAdminPage = pathname.startsWith("/admin");

  return (
    <html lang="en">
      <body className="bg-[#090a0f] text-white">
        <AuthProvider>
          {/* Header hamesha show hoga jaisa aapne kaha */}
          <Header />
          
          {children}

          {/* Footer sirf tab show hoga jab hum admin page par NAHI honge */}
          {!isAdminPage && <Footer />}
        </AuthProvider>
      </body>
    </html>
  );
}