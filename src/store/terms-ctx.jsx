"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

const TermsContext = React.createContext({
  termsData: [],
});

export function TermsContextProvider({ children }) {
  const [termsData, setTermsData] = useState([]);

  useEffect(() => {
    getTermsData();
  }, []);

  const getTermsData = async () => {
    const response = await axios.get(
      process.env.NEXT_PUBLIC_API_BASE_URL + `/terms`
    );
    const data = response.data.terms;

    setTermsData(data);
  };

  const context = {
    termsData,
  };

  return (
    <TermsContext.Provider value={context}>{children}</TermsContext.Provider>
  );
}

export default TermsContext;
