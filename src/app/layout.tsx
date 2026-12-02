import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WISHVERSE — Send Your Wish Into The Universe",
  description: "A quiet, beautiful place to make a wish, release it into the universe, and keep its light close.",
  applicationName: "WISHVERSE",
  themeColor: "#080b17",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
