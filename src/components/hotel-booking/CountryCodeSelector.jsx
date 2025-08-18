import classes from "./CountryCodeSelector.module.css";
import { useState } from "react";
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

const CountryCodeSelector = () => {
  const locale = useLocale();
  const [selectedCountryObj, setSelectedCountryObj] = useState(
    countriesWithCodes[192]
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleDropdownToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleChange = (selectedCountry) => {
    // Getting the selected country code
    const selectedCountryObj = countriesWithCodes.find(
      (country) => country.country === selectedCountry
    );

    setSelectedCountryObj(selectedCountryObj);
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
            {Object.keys(getCountries(locale)).map((country) => (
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
