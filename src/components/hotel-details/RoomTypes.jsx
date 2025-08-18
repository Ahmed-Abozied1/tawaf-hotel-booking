"use client";
import classes from "./RoomTypes.module.css";
import RoomCard from "./RoomCard";

function RoomTypes({ hotel }) {

  if (!hotel) {
    return (
      <div className={classes.main}>
        <div className={classes.container}>
          <p>Loading room types...</p>
        </div>
      </div>
    );
  }

  // Generate room types based on hotel data
  const roomTypes = [
    {
      id: 1,
      name_ar: "غرفة ثنائية",
      name_en: "Double Room",
      description_ar: "غرفة مريحة مع سريرين مفردين أو سرير مزدوج، مثالية لشخصين",
      description_en: "Comfortable room with two single beds or one double bed, perfect for two persons",
      currentPrice: hotel.currentPrice,
      originalPrice: hotel.originalPrice,
      capacity: 2,
      size: "25",
      amenities: hotel.amenities.slice(0, 4)
    },
    {
      id: 2,
      name_ar: "غرفة ثلاثية",
      name_en: "Triple Room",
      description_ar: "غرفة واسعة مع ثلاثة أسرّة مفردة، مناسبة لثلاثة أشخاص",
      description_en: "Spacious room with three single beds, suitable for three persons",
      currentPrice: hotel.currentPrice + 50,
      originalPrice: hotel.originalPrice + 100,
      capacity: 3,
      size: "35",
      amenities: hotel.amenities.slice(0, 5)
    },
    {
      id: 3,
      name_ar: "غرفة رباعية",
      name_en: "Quadruple Room",
      description_ar: "غرفة كبيرة مع أربعة أسرّة مفردة، مثالية للعائلات",
      description_en: "Large room with four single beds, perfect for families",
      currentPrice: hotel.currentPrice + 150,
      originalPrice: hotel.originalPrice + 200,
      capacity: 4,
      size: "50",
      amenities: hotel.amenities
    }
  ];

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        <div className={classes.roomGrid}>
          {roomTypes.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoomTypes; 