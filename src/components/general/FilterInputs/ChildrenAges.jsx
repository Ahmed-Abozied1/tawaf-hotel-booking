"use client";

import { useState, useContext } from "react";
import classes from "./ChildrenAges.module.css";
import { useTranslations, useLocale } from "next-intl";

import GeneralContext from "@/store/general-ctx";

function ChildrenAges({ childrenNumber, onAgeChange }) {
  const { stayDetails } = useContext(GeneralContext);
  const t = useTranslations("General.filterInputs.childrenAges");
  const locale = useLocale();

  return (
    <div className={classes.main}>
      <h4 className={classes.title}>{t("title")}</h4>
      {Array(childrenNumber)
        .fill(0)
        .map((child, i) => {
          return (
            <input
              key={i}
              type="number"
              min="0"
              max="17"
              placeholder={
                locale === "en" ? `Child ${i + 1} Age` : `عمر الطفل ${i + 1}`
              }
              onChange={(e) => {
                onAgeChange(e, i);
              }}
              value={stayDetails.roomsGuests.childrenAges[i] || ""}
            />
          );
        })}
    </div>
  );
}

export default ChildrenAges;
