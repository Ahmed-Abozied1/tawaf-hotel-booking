"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import classes from "./SwitchLang.module.css";
import Link from "next/link";

function SwitchLang({ className, onClick, dark = false }) {
  const locale = useLocale();

  return (
    <Link
      href={`/${locale === "ar" ? "en" : "ar"}`}
      className={`${classes.main} ${className}`}
      title={locale === "en" ? "Switch to Arabic" : "التغيير إلى الإنجليزية"}
      onClick={onClick}
    >
      <span className={classes.globeIcon} aria-hidden="true" />
      <span className={classes.langText}>
        {locale === "ar" ? "English" : "عربية"}
      </span>
    </Link>
  );
}

export default SwitchLang;
