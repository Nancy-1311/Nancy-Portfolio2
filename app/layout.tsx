import "./globals.css";
import { Geist } from "next/font/google";
import Particles from "./components/common/Particles";
import SmoothScroll from "./components/common/SmoothScroll";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata = {
  title: "Nancy | Full Stack Developer",
  description:
    "Full Stack Developer crafting scalable, immersive, and high-performance web experiences with modern technologies.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
  ],
  authors: [{ name: "Nancy" }],
  openGraph: {
    title: "Nancy | Full Stack Developer",
    description:
      "Full Stack Developer crafting scalable, immersive, and high-performance web experiences.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} font-sans antialiased`}>
        <SmoothScroll />
        {children}
        <Particles />
      </body>
    </html>
  );
}
