"use client";

import classes from "./RoomRow.module.css";
import { useRouter } from "@/i18n/routing";
import Image from "next/image";
import { useLocale } from "next-intl";

import PriButton from "../../general/PriButton";

function RoomRow({ image, roomType, cost, onBookNowClick }) {
  const locale = useLocale();
  const router = useRouter();

  return (
    <div className={classes.main}>
      <div className={classes.imageContainer}>
        <Image src={image} alt={roomType} fill />
      </div>
      <p className={classes.roomDetail}>
        {roomType}
        {/* <span>{roomDetail}</span> */}
      </p>
      <div className={classes.costContainer}>
        <span className={classes.cost}>
          {locale === "en" ? "SAR " + cost : cost + " ريال"}
        </span>
        /{locale === "en" ? "night" : "ليلة"}
      </div>
      <PriButton
        className={classes.bookNowBtn}
        onClick={() => {
          onBookNowClick();
          router.push("/hotel-booking");
        }}
      >
        {locale === "en" ? "Book now" : "احجز الآن"}
      </PriButton>
    </div>
  );
}

export default RoomRow;
