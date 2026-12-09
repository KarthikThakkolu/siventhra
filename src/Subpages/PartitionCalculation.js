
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
      "Calculate the estimated cost of your PVC folding partition using your required width and height.",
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
      "Calculate the estimated cost of your acrylic folding partition using your required width and height.",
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
      "Share your required dimensions to receive a quotation for your fixed PVC partition.",
    priceAvailable: false,
  },
};

const PartitionCalculation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedProductId = location.state?.selectedProductId;

  // Compatibility with the older navigation state.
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
  const [message, setMessage] = useState("");

  const widthValue = Number(width);
  const heightValue = Number(height);

  const isValidDimensions =
    width !== "" &&
    height !== "" &&
    Number.isFinite(widthValue) &&
    Number.isFinite(heightValue) &&
    widthValue > 0 &&
    heightValue > 0;

  const area = isValidDimensions
    ? widthValue * heightValue
    : 0;

  const total = product?.priceAvailable
    ? area * product.rate
    : null;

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
    setMessage("");
  };

  const handleWhatsAppEnquiry = (event) => {
    event.preventDefault();

    if (!product) return;

    if (!customerName.trim() || !/^[0-9]{10}$/.test(phone)) {
      return;
    }

    const enquiryMessage = `
Hello Siventhra Interior & Decors,

I would like to enquire about the following partition.

Product: ${product.name}
Customer Name: ${customerName}
Phone: ${phone}
Location: ${customerLocation || "Not provided"}

Width: ${width || "Not provided"} feet
Height: ${height || "Not provided"} feet
Area: ${isValidDimensions ? `${formattedArea} sq.ft.` : "Not provided"}

Rate: ${product.priceAvailable ? `${formatCurrency(product.rate)} / sq.ft.` : "Price on request"}
Estimated Amount: ${
      product.priceAvailable && isValidDimensions
        ? formatCurrency(total)
        : "Quotation required"
    }

Additional Requirements:
${message || "Not specified"}

Please contact me with further details.

Thank you.
`;

    const whatsappUrl = `https://wa.me/916383431936?text=${encodeURIComponent(
      enquiryMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // No selected product: do not display all calculators.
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
            Please return to the partition collection and select
            the product you want to calculate.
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
      {/* PRODUCT HERO */}
      <section className="pc-hero">
        <div className="pc-hero-image-wrap">
          <img
            className="pc-hero-image"
            src={product.image}
            alt={product.name}
          />
          <div className="pc-hero-overlay"></div>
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
              {product.priceAvailable
                ? "CURRENT RATE"
                : "PRICING"}
            </span>

            <strong className="pc-hero-rate-value">
              {product.priceAvailable
                ? `${product.rateLabel} / sq.ft.`
                : product.rateLabel}
            </strong>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="pc-intro">
        <div className="pc-intro-content">
          <div className="pc-eyebrow">
            PLAN YOUR SPACE
          </div>

          <h2 className="pc-section-title">
            Calculate Your Partition Cost
          </h2>

          <p className="pc-intro-description">
            {product.description}
          </p>
        </div>

        <div className="pc-product-indicator">
          <span className="pc-indicator-dot"></span>
          <span>{product.name}</span>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="pc-calculator-section">
        <div className="pc-calculator-heading">
          <div className="pc-eyebrow">
            DIMENSION & ESTIMATION
          </div>

          <h2 className="pc-section-title">
            Your Space Measurements
          </h2>

          <p className="pc-section-description">
            Enter the width and height of your required partition
            to calculate the area.
          </p>
        </div>

        <div className="pc-calculator-layout">
          {/* DIMENSIONS */}
          <div className="pc-calculator-card">
            <div className="pc-card-heading">
              <div className="pc-card-icon">⌂</div>

              <div>
                <h3 className="pc-card-title">
                  Enter Dimensions
                </h3>

                <p className="pc-card-subtitle">
                  Measurements are in feet.
                </p>
              </div>
            </div>

            <div className="pc-dimension-fields">
              <div className="pc-field">
                <label className="pc-field-label">
                  Width
                </label>

                <div className="pc-input-wrap">
                  <input
                    className="pc-input"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Enter width"
                    value={width}
                    onChange={(event) =>
                      setWidth(event.target.value)
                    }
                  />

                  <span className="pc-input-unit">
                    FT
                  </span>
                </div>
              </div>

              <div className="pc-field">
                <label className="pc-field-label">
                  Height
                </label>

                <div className="pc-input-wrap">
                  <input
                    className="pc-input"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Enter height"
                    value={height}
                    onChange={(event) =>
                      setHeight(event.target.value)
                    }
                  />

                  <span className="pc-input-unit">
                    FT
                  </span>
                </div>
              </div>
            </div>

            <div className="pc-measurement-note">
              <span className="pc-note-icon">ⓘ</span>
              Please enter measurements in feet. For example,
              8.5 feet or 7 feet.
            </div>

            {/* AREA */}
            <div className="pc-area-result">
              <div className="pc-area-result-label">
                TOTAL PARTITION AREA
              </div>

              <div className="pc-area-result-value">
                {formattedArea}
                <span> sq.ft.</span>
              </div>

              <div className="pc-area-formula">
                {isValidDimensions
                  ? `${widthValue} ft × ${heightValue} ft`
                  : "Width × Height"}
              </div>
            </div>

            <button
              type="button"
              className="pc-reset-button"
              onClick={resetCalculator}
            >
              ↻ Reset Measurements
            </button>
          </div>

          {/* PRICE SUMMARY */}
          <div className="pc-summary-card">
            <div className="pc-summary-top">
              <div className="pc-eyebrow">
                YOUR ESTIMATE
              </div>

              <h3 className="pc-summary-title">
                Price Summary
              </h3>

              <p className="pc-summary-product">
                {product.name}
              </p>
            </div>

            <div className="pc-summary-divider"></div>

            <div className="pc-summary-row">
              <span>Product</span>
              <strong>{product.name}</strong>
            </div>

            <div className="pc-summary-row">
              <span>Area</span>
              <strong>
                {formattedArea} sq.ft.
              </strong>
            </div>

            <div className="pc-summary-row">
              <span>Rate</span>
              <strong>
                {product.priceAvailable
                  ? `${formatCurrency(product.rate)} / sq.ft.`
                  : "Price on request"}
              </strong>
            </div>

            <div className="pc-summary-divider"></div>

            <div className="pc-total-label">
              ESTIMATED TOTAL
            </div>

            <div className="pc-total-value">
              {product.priceAvailable
                ? formatCurrency(total || 0)
                : "Quotation required"}
            </div>

            <p className="pc-summary-note">
              {product.priceAvailable
                ? "This is an approximate material estimate. Final pricing may vary based on measurements, design and installation requirements."
                : "Share your measurements and our team will provide a quotation for this product."}
            </p>

            <button
              type="button"
              className="pc-summary-button"
              onClick={() =>
                document
                  .getElementById("pc-enquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Request Final Quotation →
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS */}
      <section className="pc-details-section">
        <div className="pc-details-content">
          <div className="pc-eyebrow">
            YOUR SELECTED SOLUTION
          </div>

          <h2 className="pc-section-title">
            Designed Around Your Space
          </h2>

          <p className="pc-section-description">
            Every partition project is different. Share your
            measurements and requirements with Siventhra.
            We will help you plan a suitable solution for your
            interior.
          </p>
        </div>

        <div className="pc-details-highlight">
          <div className="pc-highlight-mark">✧</div>

          <h3 className="pc-highlight-title">
            {product.name}
          </h3>

          <p className="pc-highlight-description">
            Customized measurements • Design guidance •
            Professional installation
          </p>
        </div>
      </section>

      {/* CUSTOMER ENQUIRY */}
      <section
        className="pc-enquiry-section"
        id="pc-enquiry"
      >
        <div className="pc-enquiry-info">
          <div className="pc-eyebrow">
            LET'S DISCUSS YOUR PROJECT
          </div>

          <h2 className="pc-enquiry-title">
            Get Your
            <br />
            Final Quotation.
          </h2>

          <p className="pc-enquiry-description">
            Enter your contact details and send your
            measurements directly to our team on WhatsApp.
          </p>

          <div className="pc-enquiry-product">
            <span className="pc-enquiry-product-label">
              SELECTED PRODUCT
            </span>

            <strong>{product.name}</strong>
          </div>
        </div>

        <div className="pc-enquiry-form-card">
          <h3 className="pc-form-title">
            Request a Quotation
          </h3>

          <p className="pc-form-description">
            Fill in your details to continue.
          </p>

          <form
            className="pc-form"
            onSubmit={handleWhatsAppEnquiry}
          >
            <div className="pc-field">
              <label className="pc-field-label">
                Your Name
              </label>

              <input
                className="pc-input"
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={(event) =>
                  setCustomerName(event.target.value)
                }
                required
              />
            </div>

            <div className="pc-field">
              <label className="pc-field-label">
                Phone Number
              </label>

              <input
                className="pc-input"
                type="tel"
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))
                }
                required
              />
            </div>

            <div className="pc-field">
              <label className="pc-field-label">
                Your Location
              </label>

              <input
                className="pc-input"
                type="text"
                placeholder="Enter your city or area"
                value={customerLocation}
                onChange={(event) =>
                  setCustomerLocation(event.target.value)
                }
              />
            </div>

            <div className="pc-field">
              <label className="pc-field-label">
                Additional Requirements
              </label>

              <textarea
                className="pc-input pc-textarea"
                placeholder="Tell us about your project..."
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
              />
            </div>

            <div className="pc-enquiry-calculation">
              <div className="pc-enquiry-calculation-row">
                <span>Selected Product</span>
                <strong>{product.name}</strong>
              </div>

              <div className="pc-enquiry-calculation-row">
                <span>Calculated Area</span>
                <strong>
                  {isValidDimensions
                    ? `${formattedArea} sq.ft.`
                    : "Not entered"}
                </strong>
              </div>

              <div className="pc-enquiry-calculation-row">
                <span>Estimated Amount</span>
                <strong>
                  {product.priceAvailable && isValidDimensions
                    ? formatCurrency(total)
                    : "Quotation required"}
                </strong>
              </div>
            </div>

            <button
              className="pc-submit-button"
              type="submit"
            >
              Send Enquiry on WhatsApp →
            </button>

            <p className="pc-form-footer">
              Our team will contact you to discuss your
              requirements and final quotation.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER CTA */}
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
          Thoughtful partition solutions for beautiful
          and functional interiors.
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
