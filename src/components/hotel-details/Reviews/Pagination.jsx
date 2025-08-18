"use client";

import classes from "./Pagination.module.css";
import { useLocale } from "next-intl";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const locale = useLocale();

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className={classes.main}>
      <button 
        className={`${classes.navButton} ${currentPage === 1 ? classes.disabled : ''}`}
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        {locale === "en" ? "Previous" : "السابق"}
      </button>

      <span className={classes.pageInfo}>
        {locale === "en" ? "Page" : "صفحة"} {currentPage} {locale === "en" ? "of" : "من"} {totalPages}
      </span>

      <button 
        className={`${classes.navButton} ${currentPage === totalPages ? classes.disabled : ''}`}
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        {locale === "en" ? "Next" : "التالي"}
      </button>
    </div>
  );
}

export default Pagination;
