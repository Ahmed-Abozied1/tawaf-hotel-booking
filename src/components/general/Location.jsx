import classes from "./Location.module.css";
import Image from "next/image";

function location({ className, location, isBeg }) {
  return (
    <span
      className={`${classes.location} ${isBeg ? classes.beg : ""} ${className}`}
    >
      <Image
        src="/icons/location-grey.svg"
        alt="location"
        width={isBeg ? "18" : "16"}
        height={isBeg ? "18" : "16"}
      />
      {location}
    </span>
  );
}

export default location;
