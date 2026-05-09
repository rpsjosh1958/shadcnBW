import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import StoreProvider from "@/components/providers/redux-provider";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BW Demo Flow",
  description: "Strict Black & White demo flow with shadcn ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <TooltipProvider>
            <div className="noise-overlay" />
            {children}
            <Toaster position="top-center" richColors={false} theme="light" />
          </TooltipProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
