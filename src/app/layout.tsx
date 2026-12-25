
import type { Metadata } from "next";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import "./globals.css";

import {
  Plus_Jakarta_Sans,
  DM_Serif_Display,
  Hind_Siliguri,
  Geist_Mono,
} from "next/font/google";

import { cn } from "@/lib/utils";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-krishi-jakarta",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-krishi-display",
  display: "swap",
});

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-krishi-bangla",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-krishi-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KrishiHaat | Farm to Home",
  description: "Farm-to-Home Harvest Pre-Order Platform",
};

const themeInitScript = `
(function () {
  try {
    var theme = localStorage.getItem("krishihaat-theme");
    var root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
      root.dataset.theme = "dark";
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.dataset.theme = "light";
      root.style.colorScheme = "light";
    }
  } catch (error) {
    console.error("Theme initialization failed:", error);
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans",
        jakarta.variable,
        dmSerif.variable,
        hind.variable,
        geistMono.variable
      )}
    >
      <head>
        <script
          id="krishihaat-theme-init"
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
      </head>

      <body>
        <ThemeProvider>
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
