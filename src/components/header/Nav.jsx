import classes from "./Nav.module.css";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { useEffect, useState } from "react";
import Image from "next/image";
import SwitchLang from "./Action/SwitchLang";

function Nav({ onNavItemClick, dark = false, showLang = true }) {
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
      {showLang && (
        <SwitchLang className={classes.langSwitcher} onClick={onNavItemClick} dark={dark} />
      )}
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
      {/* Removed reviews link from navbar as requested */}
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
        href="https://wa.me/966501874525"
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
