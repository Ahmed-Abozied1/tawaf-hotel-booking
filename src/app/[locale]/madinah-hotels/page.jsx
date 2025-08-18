import { unstable_setRequestLocale } from "next-intl/server";
import Hotels from "@/components/hotels/Hotels";

function MadinahHotelsPage({ params }) {
  unstable_setRequestLocale(params.locale);

  return (
    <div className="hotel-booking-page">
      <Hotels initialDestination="Madinah" />
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { locale } = params;
  return {
    title: locale === "en" ? "Hotels in Madinah" : "فنادق في المدينة المنورة",
    description: locale === "en" 
      ? "Find the best hotels in Madinah for your pilgrimage journey" 
      : "اعثر على أفضل الفنادق في المدينة المنورة لرحلة الحج والعمرة",
  };
}

export default MadinahHotelsPage;