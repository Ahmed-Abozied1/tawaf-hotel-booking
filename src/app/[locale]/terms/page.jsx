import Trms from "@/components/terms/Terms";

import { TermsContextProvider } from "@/store/terms-ctx";

function Terms() {
  return (
    <main>
      <TermsContextProvider>
        <Trms />
      </TermsContextProvider>
    </main>
  );
}

export default Terms;
