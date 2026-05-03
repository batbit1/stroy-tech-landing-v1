import type { Metadata } from "next";
import "./globals.css";

const baseTitle =
  "СТРОЙ ТЕХНОЛОГИЯ — строительство домов и объектов под ключ в Оренбурге";
const baseDescription =
  "Строительство домов, коммерческих и промышленных объектов под ключ в Оренбурге и Оренбургской области. Дома из кирпича, газобетона и газоблока, реконструкция, инженерные коммуникации, генподряд и расчет стоимости.";

export const metadata: Metadata = {
  title: baseTitle,
  description: baseDescription,
  keywords: [
    "строительство домов Оренбург",
    "строительство домов под ключ Оренбург",
    "строительство дома под ключ",
    "строительство частных домов",
    "строительство коммерческих объектов",
    "строительство промышленных объектов",
    "строительство домов из кирпича",
    "строительство домов из газобетона",
    "строительство домов из газоблока",
    "стоимость строительства дома",
    "расчет строительства дома",
    "строительство дома на участке",
    "генеральный подряд Оренбург",
    "реконструкция зданий Оренбург",
    "инженерные коммуникации Оренбург",
    "Оренбургская область",
  ],
  openGraph: {
    title: baseTitle,
    description: baseDescription,
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
