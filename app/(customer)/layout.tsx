import type { Metadata } from "next";
import Header from "@/components/shop/global/header";
import Footer from "@/components/shop/global/footer";
import "../customer-theme.css";

export const metadata: Metadata = {
  title: "Wine Shop - Premium Wines, Spirits & Beers",
  description: "Discover sophisticated wines from California & Washington in Kenya. Premium collection, exclusive tastings, and doorstep delivery.",
};

export default function CustomerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="customer-layout">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
