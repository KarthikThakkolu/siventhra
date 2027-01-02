
import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";

import {
  getWallpapers,
  getPdfUrl,
  createWallpaperQuotation
} from "../Services/WallpaperApi";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./WallpaperSystem.css";

// Use the locally hosted PDF.js worker.
pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

const ROLL_COVERAGE = 50;
const WHATSAPP_NUMBER = "6383431936";

const normalizeCategory = (value) =>
  String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

const findMatchingCategory = (catalogues, requestedCategory) => {
  if (!requestedCategory || requestedCategory === "All") return "All";

  const requested = normalizeCategory(requestedCategory);
  if (!requested) return "All";

  const matchingCatalogue = catalogues.find((item) => {
    const actual = normalizeCategory(item.category || "Other");

    return (
      actual === requested ||
      actual.includes(requested) ||
      requested.includes(actual)
    );
  });

  return matchingCatalogue
    ? matchingCatalogue.category || "Other"
    : "All";
};

const WallpaperCatalogue = () => {
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const requestedCategory = queryParams.get("category") || "All";

  const [catalogues, setCatalogues] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCatalogueId, setActiveCatalogueId] = useState("");

  const [numPages, setNumPages] = useState(0);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [pdfProgress, setPdfProgress] = useState("");

  const [selectedDesigns, setSelectedDesigns] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Load catalogues.
  useEffect(() => {
    let isMounted = true;

    const loadCatalogues = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getWallpapers();

        if (isMounted) {
          setCatalogues(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Wallpaper catalogue loading error:", err);
          setError(err.message || "Unable to load wallpaper catalogues.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCatalogues();

    return () => {
      isMounted = false;
    };
  }, []);

  // Select category from URL.
  useEffect(() => {
    if (loading) return;

    if (catalogues.length === 0) {
      setActiveCategory("All");
      setActiveCatalogueId("");
      return;
    }

    const matchedCategory = findMatchingCategory(
      catalogues,
      requestedCategory
    );

    setActiveCategory(matchedCategory);

    const matchingCatalogues =
      matchedCategory === "All"
        ? catalogues
        : catalogues.filter(
            (item) =>
              (item.category || "Other") === matchedCategory
          );

    setActiveCatalogueId(
      matchingCatalogues.length > 0
        ? String(matchingCatalogues[0]._id)
        : ""
    );

    setNumPages(0);
    setPdfError("");
    setPdfProgress("");
  }, [catalogues, requestedCategory, loading]);

  // Available categories.
  const categories = useMemo(() => {
    const available = catalogues
      .map((item) => item.category || "Other")
      .filter(Boolean);

    return ["All", ...new Set(available)];
  }, [catalogues]);

  // Filter catalogues.
  const filteredCatalogues = useMemo(() => {
    if (activeCategory === "All") return catalogues;

    return catalogues.filter(
      (item) => (item.category || "Other") === activeCategory
    );
  }, [catalogues, activeCategory]);

  // Active catalogue.
  const activeCatalogue = useMemo(
    () =>
      filteredCatalogues.find(
        (item) => String(item._id) === String(activeCatalogueId)
      ) ||
      filteredCatalogues[0] ||
      null,
    [filteredCatalogues, activeCatalogueId]
  );

  // Price per roll.
  const getPricePerRoll = (catalogue) => {
    if (!catalogue) return 0;

    if (
      catalogue.pricePerRoll !== null &&
      catalogue.pricePerRoll !== undefined
    ) {
      return Number(catalogue.pricePerRoll);
    }

    return Number(catalogue.ratePerSqFt || 0) * ROLL_COVERAGE;
  };

  // Stable catalogue ID for PDF reset.
  const activeCatalogueKey = activeCatalogue?._id
    ? String(activeCatalogue._id)
    : "";

  // PDF URL.
  const activePdfUrl = activeCatalogue
    ? getPdfUrl(activeCatalogue.pdfFile)
    : "";

  // Reset PDF viewer when catalogue changes.
  useEffect(() => {
    setNumPages(0);
    setPdfError("");
    setPdfProgress("");
    setPdfLoading(Boolean(activeCatalogueKey));

    if (activeCatalogueKey) {
      console.log("Selected catalogue:", activeCatalogue?.name);
      console.log("PDF file path:", activeCatalogue?.pdfFile);
      console.log("PDF URL:", activePdfUrl);
      console.log("PDF.js version:", pdfjs.version);
      console.log("PDF worker URL:", pdfjs.GlobalWorkerOptions.workerSrc);
    }
  }, [activeCatalogueKey, activePdfUrl]);

  // PDF successfully loaded.
  const onDocumentLoadSuccess = ({ numPages: totalPages }) => {
    console.log("PDF loaded successfully.");
    console.log("Total PDF pages:", totalPages);

    setNumPages(totalPages);
    setPdfLoading(false);
    setPdfError("");
    setPdfProgress("");
  };

  // PDF loading failed.
  const onDocumentLoadError = (error) => {
    console.error("PDF DOCUMENT LOAD ERROR:", error);
    console.error("PDF error details:", error?.stack || error);

    setPdfLoading(false);
    setPdfError(
      `PDF loading failed: ${error?.message || "Unknown error"}`
    );
  };

  // PDF source failed.
  const onDocumentSourceError = (error) => {
    console.error("PDF SOURCE ERROR:", error);
    console.error("PDF source error details:", error?.stack || error);

    setPdfLoading(false);
    setPdfError(
      `PDF source failed: ${error?.message || "Unknown error"}`
    );
  };

  // PDF source received.
  const onDocumentSourceSuccess = () => {
    console.log("PDF source received successfully.");
  };

  // PDF download progress.
  const onDocumentLoadProgress = ({ loaded, total }) => {
    if (total) {
      const percentage = Math.round((loaded / total) * 100);

      console.log(
        `PDF loading progress: ${percentage}% (${loaded}/${total})`
      );

      setPdfProgress(`Downloading PDF: ${percentage}%`);
    } else {
      console.log("PDF loading bytes:", loaded);
      setPdfProgress("Downloading PDF...");
    }
  };

  // Check selected design.
  const isDesignSelected = (catalogueId, selectedPage) =>
    selectedDesigns.some(
      (item) =>
        String(item.catalogueId) === String(catalogueId) &&
        Number(item.pageNumber) === Number(selectedPage)
    );

  // Select or deselect design.
  const toggleDesign = (selectedPage) => {
    if (!activeCatalogue) return;

    const catalogueId = String(activeCatalogue._id);

    const exists = isDesignSelected(catalogueId, selectedPage);

    if (exists) {
      setSelectedDesigns((previous) =>
        previous.filter(
          (item) =>
            !(
              String(item.catalogueId) === catalogueId &&
              Number(item.pageNumber) === Number(selectedPage)
            )
        )
      );

      return;
    }

    setSelectedDesigns((previous) => [
      ...previous,
      {
        catalogueId,
        catalogueName: activeCatalogue.name,
        category: activeCatalogue.category || "Other",
        pdfFile: activeCatalogue.pdfFile,
        pageNumber: selectedPage,
        width: "",
        height: "",
        pricePerRoll: getPricePerRoll(activeCatalogue)
      }
    ]);
  };

  // Update measurements.
  const updateMeasurement = (index, field, value) => {
    setSelectedDesigns((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  // Remove design.
  const removeDesign = (index) => {
    setSelectedDesigns((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  // Calculate quotation.
  const quotationItems = useMemo(
    () =>
      selectedDesigns.map((item) => {
        const width = Number(item.width);
        const height = Number(item.height);

        const validMeasurements =
          Number.isFinite(width) &&
          Number.isFinite(height) &&
          width > 0 &&
          height > 0;

        const area = validMeasurements ? width * height : 0;

        const rollsRequired = validMeasurements
          ? Math.ceil(area / ROLL_COVERAGE)
          : 0;

        const amount =
          rollsRequired * Number(item.pricePerRoll || 0);

        return {
          ...item,
          area,
          rollsRequired,
          amount,
          validMeasurements
        };
      }),
    [selectedDesigns]
  );

  const totalArea = quotationItems.reduce(
    (sum, item) => sum + item.area,
    0
  );

  const totalRolls = quotationItems.reduce(
    (sum, item) => sum + item.rollsRequired,
    0
  );

  const grandTotal = quotationItems.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const formatPrice = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  // Submit quotation and open WhatsApp.
  const handleSubmitQuotation = async (event) => {
    event.preventDefault();

    setError("");
    setSuccessMessage("");

    if (selectedDesigns.length === 0) {
      setError("Please select at least one wallpaper design.");
      return;
    }

    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const invalidItem = quotationItems.find(
      (item) => !item.validMeasurements
    );

    if (invalidItem) {
      setError(
        "Please enter valid width and height for every design."
      );
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        customerName: customerName.trim(),
        phone,
        items: quotationItems.map((item) => ({
          catalogueId: item.catalogueId,
          pageNumber: item.pageNumber,
          width: Number(item.width),
          height: Number(item.height)
        }))
      };

      const result = await createWallpaperQuotation(payload);
      const savedQuotation = result.quotation;

      const messageLines = [
        "Hello Siventhra Interior and Decors,",
        "",
        "I would like to enquire about my wallpaper quotation.",
        "",
        `Customer: ${savedQuotation.customerName}`,
        `Phone: ${savedQuotation.phone}`,
        "",
        "Selected Designs:"
      ];

      savedQuotation.items.forEach((item, index) => {
        messageLines.push(
          `${index + 1}. ${item.catalogueName} - Page ${item.pageNumber}`,
          `Size: ${item.width} ft x ${item.height} ft`,
          `Area: ${Number(item.area).toFixed(2)} sq.ft.`,
          `Rolls: ${item.rollsRequired}`,
          `Price per roll: ${formatPrice(item.pricePerRoll)}`,
          `Amount: ${formatPrice(item.amount)}`,
          ""
        );
      });

      messageLines.push(
        `Total Area: ${Number(savedQuotation.totalArea).toFixed(2)} sq.ft.`,
        `Total Rolls: ${savedQuotation.totalRolls}`,
        `Grand Total: ${formatPrice(savedQuotation.grandTotal)}`,
        "",
        "Please contact me regarding this quotation.",
        "",
        "Thank you."
      );

      const whatsappUrl =
        `https://wa.me/91${WHATSAPP_NUMBER}?text=` +
        encodeURIComponent(messageLines.join("\n"));

      setSuccessMessage(
        "Your quotation has been saved successfully. Opening WhatsApp..."
      );

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );
    } catch (err) {
      console.error("Wallpaper quotation submission error:", err);

      setError(
        err.message || "Unable to submit quotation."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="wp-system-page wp-catalogue-page">
      <section className="wp-catalogue-hero">
        <span className="wp-eyebrow">
          SIVENTHRA INTERIOR AND DECORS
        </span>

        <h1 className="wp-main-title">
          Explore Wallpaper Collections
        </h1>

        <p className="wp-subtitle">
          Discover your favourite designs, select your pages and calculate
          your wallpaper requirements.
        </p>

        <div className="wp-coverage-note">
          <span className="wp-coverage-icon">✦</span>
          One wallpaper roll covers 50 sq.ft.
        </div>
      </section>

      {loading ? (
        <div className="wp-loading-state">
          Loading wallpaper collections...
        </div>
      ) : error && catalogues.length === 0 ? (
        <div className="wp-error-message">{error}</div>
      ) : catalogues.length === 0 ? (
        <div className="wp-empty-state">
          No wallpaper catalogues are available yet.
        </div>
      ) : (
        <>
          <section className="wp-category-section">
            <div className="wp-section-heading">
              <span className="wp-eyebrow">FIND YOUR STYLE</span>

              <h2 className="wp-section-title">
                Wallpaper Categories
              </h2>
            </div>

            <div className="wp-category-list">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`wp-category-button ${
                    activeCategory === item
                      ? "wp-category-active"
                      : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(item);

                    const firstCatalogue =
                      item === "All"
                        ? catalogues[0]
                        : catalogues.find(
                            (catalogue) =>
                              (catalogue.category || "Other") === item
                          );

                    setActiveCatalogueId(
                      firstCatalogue
                        ? String(firstCatalogue._id)
                        : ""
                    );

                    setNumPages(0);
                    setPdfError("");
                    setPdfProgress("");
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="wp-catalogue-browser">
            <div className="wp-section-heading">
              <span className="wp-eyebrow">
                AVAILABLE COLLECTIONS
              </span>

              <h2 className="wp-section-title">
                Choose a Catalogue
              </h2>
            </div>

            {filteredCatalogues.length === 0 ? (
              <div className="wp-empty-state">
                No catalogues available in this category.
              </div>
            ) : (
              <div className="wp-catalogue-list">
                {filteredCatalogues.map((catalogue) => (
                  <button
                    type="button"
                    key={catalogue._id}
                    className={`wp-catalogue-option ${
                      String(activeCatalogue?._id) ===
                      String(catalogue._id)
                        ? "wp-catalogue-option-active"
                        : ""
                    }`}
                    onClick={() => {
                      setActiveCatalogueId(
                        String(catalogue._id)
                      );

                      setNumPages(0);
                      setPdfError("");
                      setPdfProgress("");
                    }}
                  >
                    <span className="wp-catalogue-option-name">
                      {catalogue.name}
                    </span>

                    <span className="wp-catalogue-option-category">
                      {catalogue.category || "Other"}
                    </span>

                    <span className="wp-catalogue-option-price">
                      {formatPrice(getPricePerRoll(catalogue))} / roll
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          {activeCatalogue && (
            <section className="wp-pdf-section">
              <div className="wp-pdf-heading">
                <div>
                  <span className="wp-eyebrow">
                    SELECT YOUR DESIGN
                  </span>

                  <h2 className="wp-section-title">
                    {activeCatalogue.name}
                  </h2>

                  <p className="wp-muted-text">
                    {activeCatalogue.description}
                  </p>
                </div>

                <div className="wp-pdf-price">
                  <span className="wp-muted-text">
                    Price per roll
                  </span>

                  <strong>
                    {formatPrice(getPricePerRoll(activeCatalogue))}
                  </strong>
                </div>
              </div>

              {pdfError && (
                <div className="wp-error-message">
                  {pdfError}
                </div>
              )}

              <div className="wp-pdf-viewer">
                {activePdfUrl ? (
                  <Document
                    key={activeCatalogueKey}
                    file={activePdfUrl}
                    onLoadSuccess={onDocumentLoadSuccess}
                    onLoadError={onDocumentLoadError}
                    onSourceError={onDocumentSourceError}
                    onSourceSuccess={onDocumentSourceSuccess}
                    onLoadProgress={onDocumentLoadProgress}
                    loading={
                      <div className="wp-loading-state">
                        Loading PDF catalogue...
                      </div>
                    }
                    error={
                      <div className="wp-error-message">
                        Unable to display this PDF catalogue.
                      </div>
                    }
                    noData={
                      <div className="wp-error-message">
                        No PDF file was provided.
                      </div>
                    }
                  >
                    {numPages > 0 && (
                      <div className="wp-pdf-page-grid">
                        {Array.from(
                          { length: numPages },
                          (_, index) => index + 1
                        ).map((page) => {
                          const selected = isDesignSelected(
                            activeCatalogue._id,
                            page
                          );

                          return (
                            <button
                              type="button"
                              key={page}
                              className={`wp-pdf-page-card ${
                                selected
                                  ? "wp-pdf-page-selected"
                                  : ""
                              }`}
                              onClick={() => toggleDesign(page)}
                            >
                              <span className="wp-pdf-page-preview">
                                <Page
                                  pageNumber={page}
                                  width={190}
                                  renderTextLayer={false}
                                  renderAnnotationLayer={false}
                                  onRenderError={(renderError) => {
                                    console.error(
                                      `PDF page ${page} render error:`,
                                      renderError
                                    );
                                  }}
                                />
                              </span>

                              <span className="wp-pdf-page-footer">
                                <span>Page {page}</span>

                                <span className="wp-selection-indicator">
                                  {selected ? "✓ Selected" : "Select"}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </Document>
                ) : (
                  <div className="wp-error-message">
                    PDF URL is missing for this catalogue.
                  </div>
                )}

                {pdfLoading && !pdfError && (
                  <div className="wp-loading-state">
                    Preparing PDF catalogue...
                    {pdfProgress && (
                      <p>{pdfProgress}</p>
                    )}
                  </div>
                )}

                {numPages > 0 && (
                  <div className="wp-pdf-pagination">
                    <span className="wp-muted-text">
                      {numPages} pages available
                    </span>

                    <span className="wp-muted-text">
                      Select any design pages above.
                    </span>
                  </div>
                )}
              </div>
            </section>
          )}

          <section
            className="wp-quotation-section"
            id="wallpaper-quotation"
          >
            <div className="wp-section-heading">
              <span className="wp-eyebrow">YOUR SELECTION</span>

              <h2 className="wp-section-title">
                Measurements & Quotation
              </h2>

              <p className="wp-muted-text">
                Enter the width and height in feet for each selected design.
              </p>
            </div>

            {selectedDesigns.length === 0 ? (
              <div className="wp-empty-state">
                <span className="wp-empty-icon">＋</span>

                <h3 className="wp-card-title">
                  No designs selected
                </h3>

                <p className="wp-muted-text">
                  Select one or more pages from a PDF catalogue to start
                  your quotation.
                </p>
              </div>
            ) : (
              <div className="wp-selected-design-list">
                {quotationItems.map((item, index) => (
                  <article
                    className="wp-selected-design-card"
                    key={`${item.catalogueId}-${item.pageNumber}`}
                  >
                    <div className="wp-selected-design-heading">
                      <div>
                        <span className="wp-category-badge">
                          {item.category}
                        </span>

                        <h3 className="wp-card-title">
                          {item.catalogueName}
                        </h3>

                        <p className="wp-muted-text">
                          Selected design — Page {item.pageNumber}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="wp-remove-button"
                        onClick={() => removeDesign(index)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="wp-measurement-grid">
                      <div className="wp-form-field">
                        <label className="wp-form-label">
                          Width (feet)
                        </label>

                        <input
                          className="wp-form-input"
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={item.width}
                          onChange={(event) =>
                            updateMeasurement(
                              index,
                              "width",
                              event.target.value
                            )
                          }
                          placeholder="Enter width"
                        />
                      </div>

                      <div className="wp-form-field">
                        <label className="wp-form-label">
                          Height (feet)
                        </label>

                        <input
                          className="wp-form-input"
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={item.height}
                          onChange={(event) =>
                            updateMeasurement(
                              index,
                              "height",
                              event.target.value
                            )
                          }
                          placeholder="Enter height"
                        />
                      </div>
                    </div>

                    <div className="wp-design-calculation">
                      <div className="wp-calculation-item">
                        <span>Area</span>
                        <strong>
                          {item.validMeasurements
                            ? `${item.area.toFixed(2)} sq.ft.`
                            : "—"}
                        </strong>
                      </div>

                      <div className="wp-calculation-item">
                        <span>Rolls required</span>
                        <strong>
                          {item.validMeasurements
                            ? item.rollsRequired
                            : "—"}
                        </strong>
                      </div>

                      <div className="wp-calculation-item">
                        <span>Price per roll</span>
                        <strong>
                          {formatPrice(item.pricePerRoll)}
                        </strong>
                      </div>

                      <div className="wp-calculation-item wp-calculation-total">
                        <span>Design total</span>
                        <strong>{formatPrice(item.amount)}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="wp-quotation-summary">
              <div className="wp-summary-heading">
                <span className="wp-eyebrow">ESTIMATED COST</span>

                <h3 className="wp-section-title">
                  Quotation Summary
                </h3>
              </div>

              <div className="wp-summary-grid">
                <div className="wp-summary-item">
                  <span>Selected Designs</span>
                  <strong>{selectedDesigns.length}</strong>
                </div>

                <div className="wp-summary-item">
                  <span>Total Area</span>
                  <strong>{totalArea.toFixed(2)} sq.ft.</strong>
                </div>

                <div className="wp-summary-item">
                  <span>Total Rolls</span>
                  <strong>{totalRolls}</strong>
                </div>

                <div className="wp-summary-item wp-summary-grand-total">
                  <span>Estimated Total</span>
                  <strong>{formatPrice(grandTotal)}</strong>
                </div>
              </div>

              <p className="wp-calculation-note">
                Roll calculation: each design is rounded up separately
                to whole rolls. One roll covers 50 sq.ft. Installation,
                accessories and other additional charges are not included
                unless separately quoted.
              </p>
            </div>

            <form
              className="wp-customer-form"
              onSubmit={handleSubmitQuotation}
            >
              <div className="wp-section-heading">
                <span className="wp-eyebrow">SEND YOUR ENQUIRY</span>

                <h3 className="wp-section-title">
                  Your Contact Details
                </h3>
              </div>

              <div className="wp-form-grid">
                <div className="wp-form-field">
                  <label className="wp-form-label">
                    Customer Name *
                  </label>

                  <input
                    className="wp-form-input"
                    type="text"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="wp-form-field">
                  <label className="wp-form-label">
                    Mobile Number *
                  </label>

                  <input
                    className="wp-form-input"
                    type="tel"
                    inputMode="numeric"
                    maxLength="10"
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10)
                      )
                    }
                    placeholder="10-digit mobile number"
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="wp-error-message">{error}</p>
              )}

              {successMessage && (
                <p className="wp-success-message">
                  {successMessage}
                </p>
              )}

              <button
                className="wp-primary-button wp-submit-button"
                type="submit"
                disabled={
                  submitting ||
                  selectedDesigns.length === 0 ||
                  quotationItems.some(
                    (item) => !item.validMeasurements
                  )
                }
              >
                {submitting
                  ? "Submitting Quotation..."
                  : "Submit Quotation & Enquire on WhatsApp"}
              </button>

              <p className="wp-form-footnote">
                Your quotation will be saved and your enquiry will open
                in WhatsApp.
              </p>
            </form>
          </section>
        </>
      )}
    </main>
  );
};

export default WallpaperCatalogue;
