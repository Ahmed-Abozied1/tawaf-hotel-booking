import classes from "./Footer.module.css";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";

import NavColumn from "./NavColumn";

function Footer() {
  const locale = useLocale();
  const t = useTranslations("Footer");

  return (
    <footer className={classes.main}>
      <div className={classes.container}>
        <div className={classes.footerContent}>
          {/* Company Info Section */}
          <div className={classes.companySection}>
            <Link href="/" className={classes.logoLink}>
              <Image
                className={classes.logo}
                src="/icons/logo.svg"
                alt="logo"
                width="120"
                height="40"
              />
            </Link>
            <p className={classes.companyDescription}>
              {locale === "en" 
                ? "Your trusted partner for seamless hotel bookings in Makkah and Madinah. Experience comfort and convenience at the best prices."
                : "شريكك الموثوق لحجز الفنادق في مكة والمدينة المنورة. استمتع بالراحة والخدمة المميزة بأفضل الأسعار."
              }
            </p>
            <div className={classes.socials}>
              <Link
                href="https://www.facebook.com/profile.php?id=61562561940615&mibextid=ZbWKwL"
                target="_blank"
                className={classes.socialLink}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Link>
              <Link
                href="https://www.instagram.com/tawaaf4travel?igsh=MXNmZG1meWhrcXl4cg=="
                target="_blank"
                className={classes.socialLink}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className={classes.linksSection}>
            <h3 className={classes.sectionTitle}>
              {locale === "en" ? "Links" : "الروابط"}
            </h3>
            <ul className={classes.linksList}>
              <li><Link href="/" className={classes.footerLink}>{locale === "en" ? "Homepage" : "الصفحة الرئيسية"}</Link></li>
              <li><Link href="/hotels" className={classes.footerLink}>{locale === "en" ? "Hotels" : "الفنادق"}</Link></li>
              <li><Link href="/about" className={classes.footerLink}>{locale === "en" ? "About Us" : "حولنا"}</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div className={classes.linksSection}>
            <h3 className={classes.sectionTitle}>
              {locale === "en" ? "Destinations" : "الوجهات"}
            </h3>
            <ul className={classes.linksList}>
              <li><Link href="/hotels?destination=Makkah" className={classes.footerLink}>{locale === "en" ? "Makkah Hotels" : "فنادق مكة"}</Link></li>
              <li><Link href="/hotels?destination=Madinah" className={classes.footerLink}>{locale === "en" ? "Madinah Hotels" : "فنادق المدينة"}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={classes.linksSection}>
            <h3 className={classes.sectionTitle}>
              {locale === "en" ? "Contact Us" : "تواصل معنا"}
            </h3>
            <ul className={classes.linksList}>
              <li>
                <Link href="tel:+966501874525" className={classes.footerLink}>
                  966501874525+
                </Link>
              </li>
              <li>
                <Link href="mailto:info@tawaaaf.com" className={classes.footerLink}>
                  info@tawaaaf.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={classes.bottomBar}>
          <div className={classes.copyright}>
            <span>© 2024 {locale === "en" ? "TAWAAAF" : "طواف"}. {locale === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}</span>
          </div>
          <div className={classes.legalLinks}>
            <Link href="/terms" className={classes.legalLink}>
              {locale === "en" ? "Terms of Service" : "الشروط والأحكام"}
            </Link>
            <Link href="/privacy" className={classes.legalLink}>
              {locale === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
