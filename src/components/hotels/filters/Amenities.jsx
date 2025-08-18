"use client";

import { useState } from "react";
import classes from "./Amenities.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

function Amenities({ amenities, onAmenitiesChange }) {
  const locale = useLocale();
  const [amens, setAmens] = useState([]);

  const handleAmenityChange = (amenity, isChecked) => {
    const newAmenities = [...amens];

    if (isChecked && amens.indexOf(amenity) === -1) {
      newAmenities.push(amenity);
      setAmens(newAmenities);
      onAmenitiesChange(newAmenities);
    } else {
      newAmenities.splice(newAmenities.indexOf(amenity), 1);
      setAmens(newAmenities);
      onAmenitiesChange(newAmenities);
    }
  };

  return (
    <div className={classes.main}>
      {amenities.map((amenity, i) => (
        <AmenityInput
          key={i}
          amenity={amenity}
          locale={locale}
          onChange={handleAmenityChange}
        />
      ))}
      {/* <span className={classes.moreAmenities}>
        24{locale === "en" ? "+ more" : "+ أخرى"}
      </span> */}
    </div>
  );
}

function AmenityInput({ amenity, locale, onChange }) {
  const [isInputChecked, setIsInputChecked] = useState(false);

  const handleInputChange = (e) => {
    setIsInputChecked(e.target.checked);
    onChange(amenity.id, e.target.checked);
  };

  const amenityName = amenity[`name_${locale}`];
  const amenityId = amenity.id;

  return (
    <div className={classes.amenityField}>
      <input type="checkbox" id={amenityId} onChange={handleInputChange} />
      <label htmlFor={amenityId}>
        <Image
          src={`/icons/checkbox-${
            isInputChecked ? "checked" : "unchecked"
          }.svg`}
          alt="checkbox"
          width="24"
          height="24"
        />
        {amenityName}
      </label>
    </div>
  );
}

export default Amenities;
