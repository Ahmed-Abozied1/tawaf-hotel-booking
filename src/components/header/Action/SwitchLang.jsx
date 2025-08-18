"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import classes from "./SwitchLang.module.css";
import Link from "next/link";
import Image from "next/image";

function SwitchLang({ className, onClick, dark = false }) {
  const locale = useLocale();

  return (
    <Link
      href={`/${locale === "ar" ? "en" : "ar"}`}
      className={`${classes.main} ${className}`}
      title={locale === "en" ? "Switch to Arabic" : "التغيير إلى الإنجليزية"}
      onClick={onClick}
    >
      <Image
        src={dark ? "/icons/globe-dark.svg" : "/icons/globe.svg"}
        alt="language"
        width="16"
        height="16"
        className={classes.globeIcon}
      />
      <span className={classes.langText}>
        {locale === "ar" ? "English" : "عربية"}
      </span>
    </Link>
  );
}

export default SwitchLang;
