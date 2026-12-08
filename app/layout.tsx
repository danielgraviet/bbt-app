import type { Metadata, Viewport } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Barbell Therapy",
  description: "Training programs, workout logs, and coach check-ins.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
