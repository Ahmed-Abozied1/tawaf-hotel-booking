"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

function HotelDetails() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to hotels page if no specific hotel is selected
    router.push("/hotels");
  }, [router]);

  return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center',
      fontFamily: 'Poppins, sans-serif'
    }}>
      <h2>Redirecting to Hotels...</h2>
      <p>Please select a specific hotel to view details.</p>
    </div>
  );
}

export default HotelDetails;
