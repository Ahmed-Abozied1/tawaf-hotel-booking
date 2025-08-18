import { unstable_setRequestLocale } from "next-intl/server";
import Hotels from "@/components/hotels/Hotels";

function HotelsPage({ params }) {
  unstable_setRequestLocale(params.locale);

  return (
    <div className="hotel-booking-page">
      <Hotels initialDestination="Makkah" />
    </div>
  );
}

export default HotelsPage;
