import classes from "./Action.module.css";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

import SwitchLang from "./SwitchLang";

function Action({ className, dark }) {
  const trans = useTranslations("Header");

  return (
    <div className={`${classes.main} ${dark ? classes.dark : ""} ${className}`}>
      <SwitchLang dark={dark} />
    </div>
  );
}

export default Action;
