import { useContext } from "react";
import classes from "./Amenities.module.css";
import { useLocale } from "next-intl";

import Title from "../general/SecTitle";
import Amenity from "./Amenity";

import HotelDetailsContext from "@/store/hotel-details-ctx";

function Amenities() {
  const { hotelDetails } = useContext(HotelDetailsContext);
  const locale = useLocale();


  return (
    <section className={classes.main}>
      <div className={classes.grid}>
        <Title className={classes.title}>
          {locale === "en" ? "Amenities" : "وسائل الراحة"}
        </Title>
      </div>

      <div className={classes.amenitiesContainer}>
        {hotelDetails.amenities.map((amen, i, amens) => {
          if (i !== 0 && i % 5) return;

          return (
            <div key={amen.id} className={classes.column}>
              <Amenity icon={amen.image} amenity={amen["name_" + locale]} />
              {amens[i + 1] ? (
                <Amenity
                  icon={amens[i + 1].image}
                  amenity={amens[i + 1]["name_" + locale]}
                />
              ) : null}
              {amens[i + 2] ? (
                <Amenity
                  icon={amens[i + 2].image}
                  amenity={amens[i + 2]["name_" + locale]}
                />
              ) : null}
              {amens[i + 3] ? (
                <Amenity
                  icon={amens[i + 3].image}
                  amenity={amens[i + 3]["name_" + locale]}
                />
              ) : null}
              {amens[i + 4] ? (
                <Amenity
                  icon={amens[i + 4].image}
                  amenity={amens[i + 4]["name_" + locale]}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Amenities;
