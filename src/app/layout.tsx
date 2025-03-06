import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./globals.css";
import { ThemeProvider } from "@mui/material";
import { theme } from "@/modules/share/assets/Theme";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Rent RYX",
  description: "Rent Vehicle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>{children}</ThemeProvider>
          <div>
            <Toaster />
          </div>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
