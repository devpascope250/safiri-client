import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import PageLoader from "@/components/dashboard/PageLoader";
import { ReactQueryProvider } from "@/lib/react-query";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster} from "react-hot-toast";
import DashboardLayoutPartner from "@/components/dashboard/DashboardLayoutPartner";
import DashboardLayoutStaff from "@/components/dashboard/DashboardLayoutStaff";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Logistic Dashboard | Admin Partal",
  description: "The admin panel for the logistic dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider pageProps={{}}>
          <AuthProvider>
            <PageLoader />
            <Toaster
              position="top-right"
              reverseOrder={false}
              toastOptions={{
                className: "text-sm",
                style: {
                  background: "#363636",
                  color: "#fff",
                },
              }}
            />
            <DashboardLayoutStaff>{children}</DashboardLayoutStaff>
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
