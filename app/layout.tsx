import "./globals.css";
import Header from "@/components/Header";
import MobileCardMenu from "@/components/MobileCardMenu";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar / Header */}
        <Header />

        {/* Flipkart-style cards (mobile & tablet only) */}
        <MobileCardMenu />

        {children}
      </body>
    </html>
  );
}