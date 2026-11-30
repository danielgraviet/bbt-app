import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Barbell Therapy",
  description: "Training programs, workout logs, and coach check-ins.",
  icons: { icon: "/bbt.svg" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
