import { useContext } from "react";
import classes from "./SideFilters.module.css";
import { useLocale } from "next-intl";

import Accordion from "./Accordion";
import PriceSlider from "./filters/PriceSlider";
import Rating from "./filters/Rating";

import HotelsContext from "@/store/hotels-ctx";

function SideFilters({ isOpen, onToggle }) {
  const locale = useLocale();
  const { addSearchFilter, isJustFiltered, handleSearchHotels } =
    useContext(HotelsContext);

  return (
    <aside className={`${classes.sideFilters} ${isOpen ? classes.active : ""}`}>
      <div className={classes.header}>
        <h3 className={classes.filtersTitle}>
          {locale === "en" ? "Filter Results" : "تصفية النتائج"}
        </h3>
        {isJustFiltered ? (
          <button
            type="button"
            className={classes.applyBtn}
            onClick={() => {
              handleSearchHotels();
              onToggle();
            }}
          >
            {locale === "en" ? "Show Results" : "عرض النتائج"}
          </button>
        ) : null}
      </div>

      <Accordion title={locale === "en" ? "Price Range" : "نطاق السعر"}>
        <PriceSlider
          onMinPriceChange={(price) => {
            addSearchFilter("minPrice", price);
          }}
          onMaxPriceChange={(price) => {
            addSearchFilter("maxPrice", price);
          }}
        />
      </Accordion>
      <Accordion title={locale === "en" ? "Hotel Classification" : "تصنيف الفندق"}>
        <Rating
          onRatingChange={(rating) => {
            addSearchFilter("rating", rating);
          }}
        />
      </Accordion>

      <span className={classes.sideFiltersCloseArea} onClick={onToggle}></span>
    </aside>
  );
}

export default SideFilters;
