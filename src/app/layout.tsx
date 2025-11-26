import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ChangeThemeBtn } from "@/components/utility/ChangeThemeBtn/ChangeThemeBtn";
import { ToastProvider } from "@/providers/ToastProvider";
import { Toast } from "@/components/utility/Toast/Toast";

export const metadata: Metadata = {
  title: "Supabase Auth",
  description: "A simple project to demonstrate how to implement supabase auth",
};

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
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
                const theme = localStorage.getItem('theme') || 'light';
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
      <ThemeProvider>
        <ToastProvider>
          <body className={poppins.className}>
            <main>{children}</main>
            <ChangeThemeBtn />
            <Toast />
          </body>
        </ToastProvider>
      </ThemeProvider>
    </html>
  );
}
