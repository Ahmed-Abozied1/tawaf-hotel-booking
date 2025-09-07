import { Poppins, Alexandria } from "next/font/google";
import localFont from "next/font/local";
import "@/style/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

import { GeneralContextProvider } from "@/store/general-ctx";
import { HotelDetailsContextProvider } from "@/store/hotel-details-ctx";
import { HotelsContextProvider } from "@/store/hotels-ctx";
import { HomeContextProvider } from "@/store/home-ctx";

const tradeGothic = localFont({
  src: "./fonts/trade-gothic-lt-std-extended.otf",
  variable: "--font-trade",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["latin"],
  variable: "--font-alexandria",
});

export const metadata = {
  title: "طواف لخدمات الحج والعمرة",
  description: "",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"}>
      <body
        className={`${poppins.variable} ${tradeGothic.variable} ${alexandria.variable}`}
      >
        <NextIntlClientProvider messages={messages}>
          <GeneralContextProvider>
            <Header />
            
            <HotelDetailsContextProvider>
              <HotelsContextProvider>
                <HomeContextProvider>{children}</HomeContextProvider>
              </HotelsContextProvider>
            </HotelDetailsContextProvider>
          </GeneralContextProvider>

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
