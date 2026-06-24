import "./globals.css";
import { SessionProvider } from "next-auth/react";

export const metadata = {
  title: "ListCraft — AI Amazon Listing Generator",
  description:
    "Turn product details into SEO-optimized Amazon listings in seconds. AI-generated title, bullet points, description, and backend keywords.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
