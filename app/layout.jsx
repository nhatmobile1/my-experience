import { Jost } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.nhattran.me"),
  title: "Nhat Tran - Marketing Operations Expert",
  description:
    "Marketing Operations leader building the systems B2B marketing teams run on: marketing automation, integrations, tech stack governance, and AI agents in production.",
  openGraph: {
    title: "Nhat Tran - Marketing Operations Expert",
    description:
      "Building the systems B2B marketing teams run on: marketing automation, integrations, tech stack governance, and AI agents in production.",
    url: "https://www.nhattran.me",
    siteName: "Nhat Tran Portfolio",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={jost.variable}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
