import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Today — Todo list",
  description: "Plan today's priorities and keep track of what you finish.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
