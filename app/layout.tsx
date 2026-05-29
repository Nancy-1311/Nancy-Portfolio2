import "./globals.css";
import { Geist } from "next/font/google";
import Particles from "./components/common/Particles";
import SmoothScroll from "./components/common/SmoothScroll";  
const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "Nancy Portfolio",
  description: "Premium Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <SmoothScroll />
        {children}
        <Particles />
      </body>
    </html>
  );
}