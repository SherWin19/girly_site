import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دفترچه‌ی ما | یادداشت‌ها و نکته‌های درسی",
  description: "یک گوشه‌ی امن و دوست‌داشتنی برای خاطره‌ها، نکته‌های درسی و کشف‌های کوچک روزانه.",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
