import classes from "./CountryCodeSelector.module.css";
import { useState, useEffect } from "react";
import { callingCountries } from "country-data";
import { useLocale } from "next-intl";
import Image from "next/image";

import ClickOutsideWrapper from "../general/ClickOutsideWrapper";

import getCountries from "@/utils/countries";

const countriesWithCodes = callingCountries.all.map((country) => ({
  country: country.name,
  code: country.countryCallingCodes[0].replace(/\s+/g, ""),
}));
// console.log(countriesWithCodes);

// countriesWithCodes.sort((a, b) => a.country.localeCompare(b.country));

const priorityListEn = [
  "Saudi Arabia",
  "Egypt",
  "United Arab Emirates",
  "Kuwait",
  "Qatar",
  "Oman",
  "Bahrain",
];

const priorityListAr = [
  "المملكة العربية السعودية",
  "مصر",
  "الإمارات العربية المتحدة",
  "الكويت",
  "قطر",
  "عمان",
  "البحرين",
];

const CountryCodeSelector = ({ onCodeChange }) => {
  const locale = useLocale();
  const [selectedCountryObj, setSelectedCountryObj] = useState(
    countriesWithCodes[192]
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    if (typeof onCodeChange === "function") {
      onCodeChange(selectedCountryObj.code);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDropdownToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleChange = (selectedCountry) => {
    // Getting the selected country code
    const selectedCountryObj = countriesWithCodes.find(
      (country) => country.country === selectedCountry
    );

    setSelectedCountryObj(selectedCountryObj);
    if (typeof onCodeChange === "function") {
      onCodeChange(selectedCountryObj.code);
    }
    handleDropdownToggle();
  };

  return (
    <div className={classes.main} data-countrycode={selectedCountryObj.code}>
      <ClickOutsideWrapper onClickOutside={() => setIsDropdownOpen(false)}>
        <div className={classes.selectionValue} onClick={handleDropdownToggle}>
          <Image
            src="/icons/chevron-bottom.svg"
            alt="Dropdown Icon"
            width="16"
            height="16"
          />
          {selectedCountryObj.code}
        </div>
        {isDropdownOpen ? (
          <div className={classes.countriesDropdown}>
            {(() => {
              const mapping = getCountries(locale);
              const entries = Object.keys(mapping);
              const priority = locale === 'ar' ? priorityListAr : priorityListEn;
              const prioritized = entries.filter(c => priority.includes(c));
              const rest = entries.filter(c => !priority.includes(c));
              const ordered = [...prioritized, ...rest];
              return ordered;
            })().map((country) => (
              <span
                key={country}
                className={`${classes.option} ${
                  locale === "ar"
                    ? getCountries("ar")[country] === selectedCountryObj.country
                      ? classes.active
                      : ""
                    : country === selectedCountryObj.country
                    ? classes.active
                    : ""
                }`}
                onClick={handleChange.bind(
                  this,
                  locale === "ar" ? getCountries("ar")[country] : country
                )}
              >
                {country}
              </span>
            ))}
          </div>
        ) : null}
      </ClickOutsideWrapper>
    </div>
  );
};

export default CountryCodeSelector;
