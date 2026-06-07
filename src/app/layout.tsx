import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Widget Builder - Create No-Code Widgets for Any Website',
  description: 'Design and deploy interactive, embeddable widgets without coding. Perfect for small businesses, marketers, and web developers looking for quick, professional web tools.',
  openGraph: {
    "title": "Widget Builder - Create No-Code Widgets for Any Website",
    "description": "Design and deploy interactive, embeddable widgets without coding. Perfect for small businesses, marketers, and web developers looking for quick, professional web tools.",
    "url": "https://www.widgetbuilder.app",
    "siteName": "Widget Builder",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/closeup-computer-screen-software-developer-typing-programming-language-it-startup-agency-display-concept-system-engineer-writing-source-code-scrolling-text-database-functions-script_482257-33355.jpg",
        "alt": "Widget Builder dashboard with various widgets"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Widget Builder - Create No-Code Widgets for Any Website",
    "description": "Design and deploy interactive, embeddable widgets without coding. Perfect for small businesses, marketers, and web developers looking for quick, professional web tools.",
    "images": [
      "http://img.b2bpic.net/free-photo/closeup-computer-screen-software-developer-typing-programming-language-it-startup-agency-display-concept-system-engineer-writing-source-code-scrolling-text-database-functions-script_482257-33355.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
