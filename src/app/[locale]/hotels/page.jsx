import { unstable_setRequestLocale } from "next-intl/server";
import Hotels from "@/components/hotels/Hotels";

async function HotelsPage({ params }) {
  const { locale } = await params;
  unstable_setRequestLocale(locale);

  return (
    <div className="hotel-booking-page">
      <Hotels initialDestination="Makkah" />
    </div>
  );
}

export default HotelsPage;
