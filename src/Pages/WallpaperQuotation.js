
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback
} from "react";

import { useNavigate } from "react-router-dom";

import {
  getWallpapers,
  getPdfUrl,
  createWallpaperQuotation
} from "../Services/WallpaperApi";

import { Document, Page, pdfjs } from "react-pdf";

import "./WallpaperSystem.css";

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const STORAGE_KEY = "siventhraSelectedWallpaperDesigns";

function WallpaperQuotation() {
  const navigate = useNavigate();

  // Selected wallpaper designs
  const [designs, setDesigns] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  // Catalogue and customer information
  const [catalogues, setCatalogues] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedQuotation, setSavedQuotation] = useState(null);

  // Individual design measurements
  const [measurements, setMeasurements] = useState({});

  // Fetch wallpaper catalogues
  useEffect(() => {
    let isMounted = true;

    getWallpapers()
      .then((data) => {
        if (isMounted) {
          setCatalogues(data);
        }
      })
      .catch((error) => {
        if (isMounted) {
          setMessage(error.message);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Get wallpaper rate
  // useCallback prevents unnecessary function recreation
  const getRate = useCallback(
    (catalogueId) => {
      const catalogue = catalogues.find(
        (item) => item._id === catalogueId
      );

      return Number(catalogue?.ratePerSqFt || 0);
    },
    [catalogues]
  );

  // Update individual measurements
  const updateMeasurement = (key, field, value) => {
    setMeasurements((previous) => ({
      ...previous,
      [key]: {
        ...previous[key],
        [field]: value
      }
    }));
  };

  // Calculate wallpaper quotation
  const calculation = useMemo(() => {
    let totalArea = 0;
    let grandTotal = 0;

    const items = designs.map((design) => {
      const key = `${design.catalogueId}-${design.pageNumber}`;

      const measurement = measurements[key] || {};

      const width = Number(measurement.width || 0);
      const height = Number(measurement.height || 0);

      const rate = getRate(design.catalogueId);

      const area =
        width > 0 && height > 0
          ? width * height
          : 0;

      const amount = area * rate;

      totalArea += area;
      grandTotal += amount;

      return {
        ...design,
        width,
        height,
        rate,
        area,
        amount
      };
    });

    return {
      items,
      totalArea,
      grandTotal
    };
  }, [designs, measurements, getRate]);

  // Remove selected design
  const removeDesign = (catalogueId, pageNumber) => {
    const updated = designs.filter(
      (item) =>
        !(
          item.catalogueId === catalogueId &&
          item.pageNumber === pageNumber
        )
    );

    setDesigns(updated);

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );

    // Remove corresponding measurement
    const key = `${catalogueId}-${pageNumber}`;

    setMeasurements((previous) => {
      const updatedMeasurements = { ...previous };

      delete updatedMeasurements[key];

      return updatedMeasurements;
    });
  };

  // Submit quotation
  const submitQuotation = async (event) => {
    event.preventDefault();

    setMessage("");
    setSavedQuotation(null);

    if (!/^[0-9]{10}$/.test(phone)) {
      setMessage(
        "Please enter a valid 10-digit phone number."
      );
      return;
    }

    if (calculation.items.length === 0) {
      setMessage(
        "Please select wallpaper designs first."
      );
      return;
    }

    const incomplete = calculation.items.some(
      (item) =>
        item.width <= 0 ||
        item.height <= 0 ||
        item.rate <= 0
    );

    if (incomplete) {
      setMessage(
        "Enter valid width and height for every design. Check that each catalogue has a selling rate."
      );
      return;
    }

    setLoading(true);

    try {
      const result = await createWallpaperQuotation({
        customerName,
        phone,

        items: calculation.items.map((item) => ({
          catalogueId: item.catalogueId,
          pageNumber: item.pageNumber,
          width: item.width,
          height: item.height
        }))
      });

      setSavedQuotation(result.quotation);

      const quotation = result.quotation;

      // Prepare WhatsApp quotation details
      const lines = quotation.items.map(
        (item, index) =>
          `${index + 1}. ${item.catalogueName} - Page ${item.pageNumber}
Size: ${item.width} ft x ${item.height} ft
Area: ${item.area.toFixed(2)} sq.ft.
Rate: ₹${item.ratePerSqFt}
Amount: ₹${item.amount.toFixed(2)}`
      );

      const whatsappMessage = `Hello Siventhra Interior & Decors!

Wallpaper Quotation Request

Customer: ${customerName}
Phone: ${phone}

${lines.join("\n\n")}

Total Area: ${quotation.totalArea.toFixed(2)} sq.ft.
Estimated Total: ₹${quotation.grandTotal.toFixed(2)}

Please contact me regarding this wallpaper quotation.

Thank you.`;

      const whatsappUrl =
        `https://wa.me/6383431936?text=${encodeURIComponent(
          whatsappMessage
        )}`;

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

      setMessage(
        "Quotation saved successfully. WhatsApp enquiry is ready."
      );

    } catch (error) {
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Empty selection page
  if (designs.length === 0) {
    return (
      <div className="wp-system-page">
        <div className="wp-system-empty wp-quotation-empty">

          <div className="wp-system-title">
            No Designs Selected
          </div>

          <p>
            Please select wallpaper designs before calculating the price.
          </p>

          <button
            className="wp-system-button"
            onClick={() =>
              navigate("/wallpapers/catalogues")
            }
          >
            Browse Wallpaper Designs
          </button>

        </div>
      </div>
    );
  }

  // Main quotation page
  return (
    <div className="wp-system-page">

      <div className="wp-quotation-container">

        <div className="wp-system-eyebrow">
          SIVENTHRA INTERIOR & DECORS
        </div>

        <div className="wp-system-title">
          Wallpaper Price Calculator
        </div>

        <p className="wp-system-description">
          Enter your wall measurements to calculate the estimated
          wallpaper price. Measurements must be entered in feet.
        </p>

        <form onSubmit={submitQuotation}>

          {/* Selected wallpaper designs */}

          <div className="wp-quotation-list">

            {calculation.items.map((item) => {
              const key =
                `${item.catalogueId}-${item.pageNumber}`;

              return (
                <div
                  className="wp-quotation-card"
                  key={key}
                >

                  {/* PDF preview */}

                  <div className="wp-quotation-preview">

                    <Document
                      file={getPdfUrl(item.pdfFile)}
                      loading="Loading wallpaper preview..."
                      error="Unable to load PDF preview."
                    >
                      <Page
                        pageNumber={item.pageNumber}
                        width={150}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </Document>

                  </div>

                  {/* Design information */}

                  <div className="wp-quotation-details">

                    <div className="wp-quotation-design-name">
                      {item.catalogueName}
                    </div>

                    <div className="wp-quotation-page">
                      Selected design · Page {item.pageNumber}
                    </div>

                    <div className="wp-quotation-rate">
                      Rate: ₹{item.rate.toFixed(2)} / sq.ft.
                    </div>

                    {/* Measurements */}

                    <div className="wp-measurement-grid">

                      <div>

                        <label className="wp-system-label">
                          Width (feet)
                        </label>

                        <input
                          className="wp-system-input"
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={
                            measurements[key]?.width || ""
                          }
                          onChange={(event) =>
                            updateMeasurement(
                              key,
                              "width",
                              event.target.value
                            )
                          }
                          placeholder="Width"
                        />

                      </div>

                      <div>

                        <label className="wp-system-label">
                          Height (feet)
                        </label>

                        <input
                          className="wp-system-input"
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={
                            measurements[key]?.height || ""
                          }
                          onChange={(event) =>
                            updateMeasurement(
                              key,
                              "height",
                              event.target.value
                            )
                          }
                          placeholder="Height"
                        />

                      </div>

                    </div>

                    {/* Individual design calculation */}

                    <div className="wp-quotation-calculation">

                      <span>
                        {item.area.toFixed(2)} sq.ft. × ₹
                        {item.rate.toFixed(2)}
                      </span>

                      <strong>
                        ₹{item.amount.toFixed(2)}
                      </strong>

                    </div>

                    {/* Remove design */}

                    <button
                      type="button"
                      className="wp-system-delete"
                      onClick={() =>
                        removeDesign(
                          item.catalogueId,
                          item.pageNumber
                        )
                      }
                    >
                      Remove Design
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Quotation summary */}

          <div className="wp-quotation-summary">

            <div className="wp-system-heading">
              Quotation Summary
            </div>

            <div className="wp-summary-row">
              <span>Selected Designs</span>

              <strong>
                {designs.length}
              </strong>
            </div>

            <div className="wp-summary-row">
              <span>Total Area</span>

              <strong>
                {calculation.totalArea.toFixed(2)} sq.ft.
              </strong>
            </div>

            <div className="wp-summary-total">

              <span>Estimated Total</span>

              <strong>
                ₹{calculation.grandTotal.toFixed(2)}
              </strong>

            </div>

            <p className="wp-system-note">
              This is an estimated material calculation.
              Final quotation may vary based on wastage,
              pattern matching, surface preparation,
              adhesive, and installation charges.
            </p>

          </div>

          {/* Customer details */}

          <div className="wp-customer-details">

            <div className="wp-system-heading">
              Customer Details
            </div>

            <label className="wp-system-label">
              Your Name
            </label>

            <input
              className="wp-system-input"
              value={customerName}
              onChange={(event) =>
                setCustomerName(event.target.value)
              }
              placeholder="Enter your name"
              required
            />

            <label className="wp-system-label">
              Phone Number
            </label>

            <input
              className="wp-system-input"
              type="tel"
              maxLength="10"
              value={phone}
              onChange={(event) =>
                setPhone(
                  event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10)
                )
              }
              placeholder="10-digit phone number"
              required
            />

          </div>

          {/* Messages */}

          {message && (
            <div className="wp-system-message">
              {message}
            </div>
          )}

          {/* Submit quotation */}

          <button
            className="wp-system-button wp-quotation-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Preparing Quotation..."
              : "Save Quotation & Enquire on WhatsApp →"}
          </button>

        </form>

        {/* Saved quotation reference */}

        {savedQuotation && (
          <div className="wp-system-success">
            Quotation reference: {savedQuotation._id}
          </div>
        )}

        {/* Back button */}

        <button
          className="wp-system-back"
          onClick={() =>
            navigate("/wallpapers/catalogues")
          }
        >
          ← Back to Design Selection
        </button>

      </div>

    </div>
  );
}

export default WallpaperQuotation;
