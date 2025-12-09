import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import { ToastProvider } from "@/providers/ToastProvider";
import { Toast } from "@/components/utility/Toast/Toast";
import { IsMobileProvider } from "@/providers/IsMobileProvider";
import { MobileNavProvider } from "@/providers/MobileNavProvider";

export const metadata: Metadata = {
  title: "GYM Purpose",
  description: "Your go-to shop for premium gym kits from your favorite brands",
};

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  preload: true,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>
          {`
            html {
            visibility: hidden
            }
            `}
        </style>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
        <style>
          {`
            html {
            visibility: visible
            }
            `}
        </style>
      </head>
      <IsMobileProvider>
        <ToastProvider>
          <MobileNavProvider>
            <body className={poppins.className}>
              <main>
                {children}
                <Toast />
              </main>
            </body>
          </MobileNavProvider>
        </ToastProvider>
      </IsMobileProvider>
    </html>
  );
}
