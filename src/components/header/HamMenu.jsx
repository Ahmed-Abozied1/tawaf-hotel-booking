import classes from "./HamMenu.module.css";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";

import Nav from "./Nav";
import SwitchLang from "./Action/SwitchLang";

function HamMenu({ show, onClose }) {
  const locale = useLocale();

  return (
    <>
      <div
        className={`${classes.backdrop} ${show ? classes.active : ""}`}
        onClick={onClose}
      />
      <div className={`${classes.main} ${show ? classes.active : ""}`}>
        <div className={classes.head}>
          <span className={classes.closeBtnContainer} onClick={onClose}>
            <Image src="/icons/close.png" alt="close" width="15" height="15" />
          </span>
        </div>
        
        <Nav onNavItemClick={onClose} dark={true} showLang={false} />

        <div className={classes.bottomLang}>
          <SwitchLang className={classes.switchLangBtn} onClick={onClose} />
        </div>
      </div>
    </>
  );
}

export default HamMenu;
