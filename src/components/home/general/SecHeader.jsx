import classes from "./SecHeader.module.css";
import Navigator from "./Navigator";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";

function SecHeader({
  children,
  sliderElement,
  normalCardSize,
  responsiveCardSize,
  showViewMore,
  onViewMoreClick,
}) {
  const locale = useLocale();

  return (
    <header className={classes.main}>
      <div className={classes.content}>{children}</div>
      <div className={classes.actions}>
        <Navigator
          sliderEl={sliderElement}
          normalCardSize={normalCardSize}
          responsiveCardSize={responsiveCardSize}
        />
        {showViewMore ? (
          <button
            type="button"
            className={classes.seeAllBtn}
            onClick={onViewMoreClick}
          >
            {locale === "en" ? "View More" : "عرض المزيد"}
          </button>
        ) : null}
      </div>
    </header>
  );
}

export default SecHeader;
