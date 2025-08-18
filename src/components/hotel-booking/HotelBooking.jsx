"use client";

import { useState } from "react";
import classes from "./HotelBooking.module.css";
import Image from "next/image";

import RoomsDetails from "./RoomsDetails";
import BookingForm from "./BookingForm";
import CostDetails from "./CostDetails";
import DoneModal from "./DoneModal";

function HotelBooking() {
  const [finalData, setFinalData] = useState(null);
  const [isDoneModalOpen, setIsDoneModalOpen] = useState(false);

  const handleDoneModalToggle = () => {
    setIsDoneModalOpen((prev) => !prev);
  };

  const handleStoreFinalData = (data) => {
    setFinalData(data);
  };

  return (
    <section className={classes.main}>
      <div className={classes.grid}>
        <div className={classes.body}>
          <RoomsDetails disabled={finalData !== null && finalData.offerId} />
          <CostDetails
            className={classes.resCostDetails}
            onStoreFinalData={handleStoreFinalData}
          />
          <BookingForm
            finalData={finalData}
            onOpenDoneModal={handleDoneModalToggle}
          />
        </div>
        <CostDetails className={classes.unresCostDetails} />
      </div>

      <DoneModal
        isShown={isDoneModalOpen}
        onCloseDoneModal={handleDoneModalToggle}
      />
    </section>
  );
}

export default HotelBooking;
