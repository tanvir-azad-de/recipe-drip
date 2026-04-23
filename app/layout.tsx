import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/shared/layout/Header";
import Footer from "./components/shared/layout/Footer";
import { gentiumPlus, montserrat } from "./styles/fonts";
import { AuthProvider } from "./contexts/UserContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://recipe-drip.vercel.app"),
  title: "recipeDrip",
  description: "Cooking made easy, life made delicious."
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${gentiumPlus.variable} ${montserrat.variable} antialiased`}>
        <AuthProvider>
        <Header />
        {children}
        <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
