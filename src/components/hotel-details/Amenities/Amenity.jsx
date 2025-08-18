import classes from "./Amenity.module.css";
import Image from "next/image";

function Amenity({ icon, amenity }) {
  return (
    <div className={classes.main}>
      <Image src={icon} alt={amenity} width="24" height="24" />
      <p className={classes.amenity}>{amenity}</p>
    </div>
  );
}

export default Amenity;
