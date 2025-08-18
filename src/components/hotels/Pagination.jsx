import classes from "./Pagination.module.css";
import { useLocale } from "next-intl";

function Pagination({ currentPlacesNumber, totalPlacesNumber }) {
  const locale = useLocale();

  return (
    <div className={classes.main}>
      {locale === "en" ? "Showing" : "عرض"} {currentPlacesNumber}{" "}
      {locale === "en" ? "of" : "من"}{" "}
      <span className={classes.totalPlacesNumber}>
        {totalPlacesNumber} {locale === "en" ? "places" : "مكان"}
      </span>
    </div>
  );
}

export default Pagination;
