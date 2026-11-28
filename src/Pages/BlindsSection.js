import React, { useState } from "react";
import BlindsPage from "./BlindsPage";
import BlindDetailsPage from "./BlindDetailsPage";

export default function BlindsSection() {
  const [selectedBlind, setSelectedBlind] = useState(null);

  const handleModelSelect = (model) => {
    setSelectedBlind(model);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedBlind(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="blinds-section-wrapper">
      {selectedBlind ? (
        <BlindDetailsPage
          model={selectedBlind}
          onBack={handleBack}
          onRequestQuote={(details) => {
            console.log("Blind enquiry:", details);
          }}
        />
      ) : (
        <BlindsPage onModelSelect={handleModelSelect} />
      )}
    </div>
  );
}