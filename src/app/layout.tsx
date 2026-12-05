import type { Metadata } from "next";
import { Inter, Momo_Trust_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header } from "@/components/chrome";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const momo = Momo_Trust_Display({ variable: "--font-momo", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "live_in — live with your art, before you commit", template: "%s · live_in" },
  description: "Rent original art from galleries you trust. No pressure. No commitments. Just you and your piece.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${momo.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-black">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
