import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ConvexClientProvider } from "@/components/convex-client-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SettleUp",
  description: "SettleUp – Settle debts without the hassle.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <ConvexClientProvider>
          <Header />
          <main>{children}</main>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
