import classes from "./Nav.module.css";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { useEffect, useState } from "react";
import Image from "next/image";
import SwitchLang from "./Action/SwitchLang";

function Nav({ onNavItemClick, dark = false }) {
  const [currentPage, setCurrentPage] = useState("");
  const locale = useLocale();
  const trans = useTranslations("Header.nav");
  const pathname = usePathname();

  useEffect(() => {
    // Setting the current page depending on the pathname
    if (typeof window !== 'undefined') {
      setCurrentPage(window.location.hash || pathname.replace("/", ""));
    } else {
      setCurrentPage(pathname.replace("/", ""));
    }
  }, [pathname]);

  return (
    <nav className={classes.main}>
      <SwitchLang className={classes.langSwitcher} onClick={onNavItemClick} dark={dark} />
      <Link
        href="/"
        className={`${classes.navItem} ${
          currentPage === "" ? classes.active : ""
        }`}
        onClick={onNavItemClick}
      >
        {trans("home")}
      </Link>
      <Link
        href="/hotels"
        className={`${classes.navItem} ${
          currentPage === "hotels" ? classes.active : ""
        }`}
        onClick={onNavItemClick}
      >
        {trans("hotels")}
      </Link>
      <Link
        href="/#home-page-reviews"
        className={`${classes.navItem} ${
          currentPage === "#home-page-reviews" ? classes.active : ""
        }`}
        onClick={onNavItemClick}
      >
        {trans("reviews")}
      </Link>
      <Link
        href="/about"
        className={`${classes.navItem} ${
          currentPage === "about" ? classes.active : ""
        }`}
        onClick={onNavItemClick}
      >
        {trans("about")}
      </Link>
      <Link
        href="https://wa.me/96596982403"
        target="_blank"
        className={classes.navItem}
        onClick={onNavItemClick}
      >
        {trans("contact")}
      </Link>
    </nav>
  );
}

export default Nav;
