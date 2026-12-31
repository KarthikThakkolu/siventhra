
import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PartitionCalculation.css";

const partitionProducts = {
  1: {
    id: 1,
    category: "pvc-folding",
    name: "PVC Folding Partition",
    subtitle: "Flexible spaces, beautifully separated",
    rate: 400,
    rateLabel: "₹400",
    image:
      "https://image.makewebeasy.net/makeweb/m_1200x600/YsGdiTiFJ/DefaultData/%E0%B8%89%E0%B8%B2%E0%B8%81%E0%B8%97%E0%B8%B6%E0%B8%9A_1.jpg",
    description:
      "Calculate the estimated cost of your PVC folding partition and share your requirements with our team.",
    priceAvailable: true,
  },
  2: {
    id: 2,
    category: "acrylic",
    name: "Acrylic Folding Partition",
    subtitle: "A modern expression of privacy",
    rate: 750,
    rateLabel: "₹750",
    image:
      "https://shop2.daumcdn.net/shophow/p/Z36083682309.jpg?opt=R500x500.q90&type=thumb&ut=20260413062016",
    description:
      "Calculate the estimated cost of your acrylic folding partition and share your requirements with our team.",
    priceAvailable: true,
  },
  3: {
    id: 3,
    category: "fixed-pvc",
    name: "Fixed PVC Partition",
    subtitle: "A defined space with a clean finish",
    rate: null,
    rateLabel: "Price on request",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRJjqZmD0hUFyG5WgVCfuXexescp06sNTuqSvIZl5h3A&s=10",
    description:
      "Enter your dimensions and contact details to receive a quotation for your fixed PVC partition.",
    priceAvailable: false,
  },
};

/* Andhra Pradesh locations + Hyderabad */
const locationOptions = [
  "Amalapuram",
  "Anakapalli",
  "Anantapur",
  "Bapatla",
  "Bhimavaram",
  "Chittoor",
  "Eluru",
  "Guntur",
  "Hyderabad",
  "Kadapa",
  "Kakinada",
  "Machilipatnam",
  "Nandyal",
  "Narasaraopet",
  "Nellore",
  "Ongole",
  "Parvathipuram",
  "Paderu",
  "Proddatur",
  "Puttaparthi",
  "Rajamahendravaram",
  "Rayachoti",
  "Srikakulam",
  "Tirupati",
  "Vijayawada",
  "Visakhapatnam",
  "Vizianagaram",
  "Kurnool",
];

const additionalRequirementOptions = [
  "Supply & Installation",
  "Installation Only",
  "Material Only",
  "Site Measurement",
  "Design Consultation",
  "Custom Size / Custom Design",
  "Repair / Replacement",
];

const PartitionCalculation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedProductId = location.state?.selectedProductId;
  const selectedProductName = location.state?.selectedProduct;

  const product = useMemo(() => {
    if (selectedProductId && partitionProducts[selectedProductId]) {
      return partitionProducts[selectedProductId];
    }

    if (selectedProductName) {
      return Object.values(partitionProducts).find(
        (item) => item.name === selectedProductName
      );
    }

    return null;
  }, [selectedProductId, selectedProductName]);

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [customerLocation, setCustomerLocation] = useState("");
  const [additionalRequirement, setAdditionalRequirement] = useState("");

  // Optional customer message
  const [additionalNotes, setAdditionalNotes] = useState("");

  const widthValue = Number(width);
  const heightValue = Number(height);

  const isValidDimensions =
    width.trim() !== "" &&
    height.trim() !== "" &&
    Number.isFinite(widthValue) &&
    Number.isFinite(heightValue) &&
    widthValue > 0 &&
    heightValue > 0;

  const area = isValidDimensions ? widthValue * heightValue : 0;
  const total = product?.priceAvailable ? area * product.rate : null;
  const formattedArea = area.toFixed(2);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const resetCalculator = () => {
    setWidth("");
    setHeight("");
    setCustomerName("");
    setPhone("");
    setCustomerLocation("");
    setAdditionalRequirement("");
    setAdditionalNotes("");
  };

  /* =====================================================
     WHATSAPP QUOTATION SUBMISSION
  ===================================================== */

  const handleWhatsAppEnquiry = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    if (!product || !isValidDimensions) {
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const enquiryMessage = `
SIVENTHRA INTERIOR & DECORS
NEW PARTITION QUOTATION REQUEST

--------------------------------
PRODUCT DETAILS
--------------------------------

Product: ${product.name}

--------------------------------
DIMENSIONS
--------------------------------

Width: ${width} feet
Height: ${height} feet
Total Area: ${formattedArea} sq.ft.

--------------------------------
PRICE DETAILS
--------------------------------

Rate: ${
      product.priceAvailable
        ? `${formatCurrency(product.rate)} / sq.ft.`
        : "Price on request"
    }

Estimated Amount: ${
      product.priceAvailable
        ? formatCurrency(total)
        : "Quotation required"
    }

--------------------------------
CUSTOMER DETAILS
--------------------------------

Customer Name: ${customerName.trim()}
Mobile Number: ${phone}
Location: ${customerLocation}

--------------------------------
ADDITIONAL REQUIREMENTS
--------------------------------

${additionalRequirement}

--------------------------------
ADDITIONAL MESSAGE
--------------------------------

${additionalNotes.trim() || "No additional message provided"}

--------------------------------

Please contact this customer and provide the final quotation.

Thank you.

Siventhra Interior & Decors
Creative Spaces, Happy Faces.
`;

    const whatsappNumber = "916383431936";

    const whatsappUrl =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(enquiryMessage);

    // Open WhatsApp in the current tab.
    window.location.assign(whatsappUrl);
  };

  if (!product) {
    return (
      <main className="pc-page">
        <section className="pc-empty-state">
          <div className="pc-empty-icon">◇</div>

          <div className="pc-eyebrow">
            SIVENTHRA INTERIOR & DECORS
          </div>

          <h1 className="pc-empty-title">
            No Partition Selected
          </h1>

          <p className="pc-empty-description">
            Please return to the partition collection and select the product
            you want to calculate.
          </p>

          <button
            type="button"
            className="pc-primary-button"
            onClick={() => navigate(-1)}
          >
            Back to Partition Collections
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="pc-page">

      {/* HERO SECTION */}

      <section className="pc-hero">
        <div className="pc-hero-image-wrap">
          <img
            className="pc-hero-image"
            src={product.image}
            alt={product.name}
          />

          <div className="pc-hero-overlay" />
        </div>

        <div className="pc-hero-content">
          <button
            type="button"
            className="pc-back-button"
            onClick={() => navigate(-1)}
          >
            ← Back to Collections
          </button>

          <div className="pc-eyebrow">
            SIVENTHRA PARTITION CALCULATOR
          </div>

          <h1 className="pc-hero-title">
            {product.name}
          </h1>

          <p className="pc-hero-description">
            {product.subtitle}
          </p>

          <div className="pc-hero-rate">
            <span className="pc-hero-rate-label">
              {product.priceAvailable ? "CURRENT RATE" : "PRICING"}
            </span>

            <strong className="pc-hero-rate-value">
              {product.priceAvailable
                ? `${product.rateLabel} / sq.ft.`
                : product.rateLabel}
            </strong>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}

      <section className="pc-intro">
        <div className="pc-intro-content">
          <div className="pc-eyebrow">
            PLAN YOUR SPACE
          </div>

          <h2 className="pc-section-title">
            Measure Your Space. Get Your Quote.
          </h2>

          <p className="pc-intro-description">
            {product.description}
          </p>
        </div>

        <div className="pc-product-indicator">
          <span className="pc-indicator-dot" />
          <span>{product.name}</span>
        </div>
      </section>

      {/* CALCULATOR AND QUOTATION */}

      <section className="pc-calculator-section">
        <div className="pc-calculator-heading">
          <div className="pc-eyebrow">
            DIMENSIONS & QUOTATION
          </div>

          <h2 className="pc-section-title">
            Project Details
          </h2>

          <p className="pc-section-description">
            Enter your measurements, select your location and choose the
            service you require. The additional message is optional.
          </p>
        </div>

        <form
          className="pc-unified-card"
          onSubmit={handleWhatsAppEnquiry}
        >
          <div className="pc-unified-main">

            {/* DIMENSIONS */}

            <div className="pc-card-heading">
              <div className="pc-card-icon">⌂</div>

              <div className="pc-card-heading-copy">
                <h3 className="pc-card-title">
                  Enter Dimensions
                </h3>

                <p className="pc-card-subtitle">
                  Add the width and height of your partition in feet.
                </p>
              </div>
            </div>

            <div className="pc-dimension-fields">

              <div className="pc-field">
                <label className="pc-field-label" htmlFor="pc-width">
                  Width <span className="pc-required-mark">*</span>
                </label>

                <div className="pc-input-wrap">
                  <input
                    id="pc-width"
                    className="pc-input"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter width"
                    value={width}
                    onChange={(event) => setWidth(event.target.value)}
                    required
                  />

                  <span className="pc-input-unit">FT</span>
                </div>
              </div>

              <div className="pc-field">
                <label className="pc-field-label" htmlFor="pc-height">
                  Height <span className="pc-required-mark">*</span>
                </label>

                <div className="pc-input-wrap">
                  <input
                    id="pc-height"
                    className="pc-input"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter height"
                    value={height}
                    onChange={(event) => setHeight(event.target.value)}
                    required
                  />

                  <span className="pc-input-unit">FT</span>
                </div>
              </div>

            </div>

            <div className="pc-measurement-note">
              <span className="pc-note-icon">ⓘ</span>

              <span>
                Please enter measurements in feet. Example: 8.5 ft × 7 ft.
              </span>
            </div>

            {/* AREA RESULT */}

            <div className="pc-area-result">
              <div className="pc-area-result-label">
                TOTAL PARTITION AREA
              </div>

              <div className="pc-area-result-value">
                {formattedArea}
                <span className="pc-area-unit">sq.ft.</span>
              </div>

              <div className="pc-area-formula">
                {isValidDimensions
                  ? `${widthValue} ft × ${heightValue} ft`
                  : "Width × Height"}
              </div>
            </div>

            {/* CUSTOMER DETAILS */}

            <div className="pc-form-section-heading">
              <span className="pc-form-step">02</span>

              <div>
                <h3 className="pc-form-section-title">
                  Request a Quotation
                </h3>

                <p className="pc-form-section-subtitle">
                  Complete the required customer and project details.
                </p>
              </div>
            </div>

            <div className="pc-customer-fields">

              <div className="pc-field">
                <label className="pc-field-label" htmlFor="pc-name">
                  Your Name <span className="pc-required-mark">*</span>
                </label>

                <input
                  id="pc-name"
                  className="pc-input"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(event) =>
                    setCustomerName(event.target.value)
                  }
                  minLength={2}
                  maxLength={60}
                  required
                />
              </div>

              <div className="pc-field">
                <label className="pc-field-label" htmlFor="pc-phone">
                  Phone Number <span className="pc-required-mark">*</span>
                </label>

                <input
                  id="pc-phone"
                  className="pc-input"
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  maxLength="10"
                  value={phone}
                  onChange={(event) =>
                    setPhone(
                      event.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  required
                />
              </div>

              {/* LOCATION */}

              <div className="pc-field pc-field-full">
                <label className="pc-field-label" htmlFor="pc-location">
                  Select Your Location{" "}
                  <span className="pc-required-mark">*</span>
                </label>

                <select
                  id="pc-location"
                  className="pc-input pc-select"
                  value={customerLocation}
                  onChange={(event) =>
                    setCustomerLocation(event.target.value)
                  }
                  required
                >
                  <option value="" disabled>
                    Select your city / location
                  </option>

                  {locationOptions.map((place) => (
                    <option key={place} value={place}>
                      {place}
                    </option>
                  ))}
                </select>

                <span className="pc-field-hint">
                  Service locations across Andhra Pradesh and Hyderabad.
                </span>
              </div>

              {/* ADDITIONAL REQUIREMENTS */}

              <div className="pc-field pc-field-full">
                <label className="pc-field-label" htmlFor="pc-requirement">
                  Additional Requirements{" "}
                  <span className="pc-required-mark">*</span>
                </label>

                <select
                  id="pc-requirement"
                  className="pc-input pc-select"
                  value={additionalRequirement}
                  onChange={(event) =>
                    setAdditionalRequirement(event.target.value)
                  }
                  required
                >
                  <option value="" disabled>
                    Select your requirement
                  </option>

                  {additionalRequirementOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* OPTIONAL ADDITIONAL MESSAGE */}

              <div className="pc-field pc-field-full">
                <label
                  className="pc-field-label"
                  htmlFor="pc-additional-notes"
                >
                  Anything Else You'd Like to Tell Us?
                  <span className="pc-optional-text"> (Optional)</span>
                </label>

                <textarea
                  id="pc-additional-notes"
                  className="pc-input pc-textarea"
                  placeholder="Write your special requirements, design preferences or any other details..."
                  rows="4"
                  maxLength="1000"
                  value={additionalNotes}
                  onChange={(event) =>
                    setAdditionalNotes(event.target.value)
                  }
                />
              </div>

            </div>

            <p className="pc-required-info">
              <span className="pc-required-mark">*</span> Fields marked with
              an asterisk are compulsory. Additional message is optional.
            </p>

          </div>

          {/* PRICE SUMMARY */}

          <aside className="pc-unified-summary">

            <div className="pc-summary-top">
              <div className="pc-eyebrow">
                LIVE ESTIMATE
              </div>

              <h3 className="pc-summary-title">
                Price Summary
              </h3>

              <p className="pc-summary-product">
                {product.name}
              </p>
            </div>

            <div className="pc-summary-divider" />

            <div className="pc-summary-row">
              <span className="pc-summary-row-label">Product</span>

              <strong className="pc-summary-row-value">
                {product.name}
              </strong>
            </div>

            <div className="pc-summary-row">
              <span className="pc-summary-row-label">Width</span>

              <strong className="pc-summary-row-value">
                {width ? `${width} ft` : "Not entered"}
              </strong>
            </div>

            <div className="pc-summary-row">
              <span className="pc-summary-row-label">Height</span>

              <strong className="pc-summary-row-value">
                {height ? `${height} ft` : "Not entered"}
              </strong>
            </div>

            <div className="pc-summary-row">
              <span className="pc-summary-row-label">Total Area</span>

              <strong className="pc-summary-row-value">
                {isValidDimensions ? `${formattedArea} sq.ft.` : "—"}
              </strong>
            </div>

            <div className="pc-summary-row">
              <span className="pc-summary-row-label">Rate</span>

              <strong className="pc-summary-row-value">
                {product.priceAvailable
                  ? `${formatCurrency(product.rate)} / sq.ft.`
                  : "Price on request"}
              </strong>
            </div>

            <div className="pc-summary-divider" />

            <div className="pc-total-label">
              ESTIMATED TOTAL
            </div>

            <div className="pc-total-value">
              {product.priceAvailable && isValidDimensions
                ? formatCurrency(total)
                : product.priceAvailable
                ? "—"
                : "Quotation required"}
            </div>

            <p className="pc-summary-note">
              {product.priceAvailable
                ? "Approximate estimate only. Final pricing may vary based on design, site measurements and installation requirements."
                : "Our team will review your requirements and share the applicable price."}
            </p>

            {/* WHATSAPP SUBMIT */}

            <button
              className="pc-submit-button"
              type="submit"
              disabled={
                !isValidDimensions ||
                !customerName.trim() ||
                !/^[6-9][0-9]{9}$/.test(phone) ||
                !customerLocation ||
                !additionalRequirement
              }
            >
              Request Quotation on WhatsApp →
            </button>

            <button
              type="button"
              className="pc-reset-button"
              onClick={resetCalculator}
            >
              ↻ Reset Details
            </button>

            <p className="pc-form-footer">
              Complete every required field. Your enquiry will open WhatsApp
              with your project details ready to send.
            </p>

          </aside>
        </form>
      </section>

      {/* DETAILS SECTION */}

      <section className="pc-details-section">
        <div className="pc-details-content">
          <div className="pc-eyebrow">
            YOUR SELECTED SOLUTION
          </div>

          <h2 className="pc-section-title">
            Designed Around Your Space
          </h2>

          <p className="pc-section-description">
            Every partition project is different. Share your measurements and
            requirements with Siventhra. We will help you plan a suitable
            solution for your interior.
          </p>
        </div>

        <div className="pc-details-highlight">
          <div className="pc-highlight-mark">✧</div>

          <h3 className="pc-highlight-title">
            {product.name}
          </h3>

          <p className="pc-highlight-description">
            Customized measurements • Design guidance • Professional
            installation
          </p>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="pc-final-cta">
        <div className="pc-eyebrow">
          SIVENTHRA INTERIOR & DECORS
        </div>

        <h2 className="pc-final-title">
          Creative Spaces,
          <br />
          Happy Faces.
        </h2>

        <p className="pc-final-description">
          Thoughtful partition solutions for beautiful and functional
          interiors.
        </p>

        <button
          type="button"
          className="pc-final-button"
          onClick={() => navigate(-1)}
        >
          Explore Other Collections →
        </button>
      </section>

    </main>
  );
};

export default PartitionCalculation;
