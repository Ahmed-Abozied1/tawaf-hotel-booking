import { useContext } from "react";
import classes from "./Rooms.module.css";
import { useLocale } from "next-intl";

import Title from "../general/SecTitle";
import RoomRow from "./RoomRow";

import HotelDetailsContext from "@/store/hotel-details-ctx";
import GeneralContext from "@/store/general-ctx";

function Rooms() {
  const { hotelDetails } = useContext(HotelDetailsContext);
  const { setBookedHotel } = useContext(GeneralContext);
  const locale = useLocale();

  return (
    <section className={classes.main} id="hotel-details-page-rooms">
      <div className={classes.grid}>
        <Title className={classes.title}>
          {locale === "en" ? "Available Rooms" : "الغرف المتاحة"}
        </Title>
      </div>

      <div className={classes.roomsRowsContainer}>
        {hotelDetails.available_rooms.map((room) => {
          return (
            <RoomRow
              key={room.id}
              image={room.availableroom_image[0]}
              roomType={room["availableroom_type_" + locale]}
              cost={room.availableroom_price}
              onBookNowClick={() => {
                const newBookedHotel = {
                  roomId: room.id,
                  offerId: "",
                  roomType: room["availableroom_type_" + locale],
                  image: room.availableroom_image[0],
                  price: room.availableroom_price,
                  hotelName: hotelDetails["name_" + locale],
                  averageRating: hotelDetails.average_rate,
                  reviewsNumber: hotelDetails.all_rates.length,
                };

                localStorage.setItem(
                  "bookedHotel",
                  JSON.stringify(newBookedHotel)
                );
                setBookedHotel(newBookedHotel);
              }}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Rooms;
