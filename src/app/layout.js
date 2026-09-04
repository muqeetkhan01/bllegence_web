import { Plus_Jakarta_Sans } from "next/font/google";
import ClientProviders from "@/components/auth/ClientProviders";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata = {
  title: "CharacterED",
  description: "CharacterED learning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.className}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
