import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Dhananjaya G. | Data Analyst & AI/ML Engineer";
const description = "Portfolio of Dhananjaya G. — AI/ML graduate (B.E. AI & ML) building intelligent systems: NeuroLearn (Best Final Year Project), data analytics dashboards and ML recommendation engines.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Dhananjaya G", "AI/ML Engineer", "Data Analyst", "Machine Learning", "Python", "Portfolio", "Bengaluru"],
  authors: [{ name: "Dhananjaya G" }],
  openGraph: { title, description, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title, description }
};
export const viewport: Viewport = { themeColor: "#070914", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
