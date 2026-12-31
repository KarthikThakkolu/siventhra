import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getWallpapers,
  uploadWallpaper,
  deleteWallpaper
} from "../Services/WallpaperApi";

import "./WallpaperSystem.css";

const wallpaperCategories = [
  "PVC Wallpapers",
  "3D Wallpapers",
  "Texture Wallpapers",
  "Floral Wallpapers",
  "Geometric Wallpapers",
  "Murals",
  "Nature Wallpapers",
  "Kids Wallpapers",
  "Devotional Wallpapers",
  "Other"
];

const WallpaperAdmin = () => {
  const navigate = useNavigate();

  const [catalogues, setCatalogues] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("PVC Wallpapers");
  const [description, setDescription] = useState("");
  const [pricePerRoll, setPricePerRoll] = useState("");
  const [pdf, setPdf] = useState(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = sessionStorage.getItem("wallpaperAdminToken");

  const loadCatalogues = async () => {
    try {
      setLoading(true);

      const data = await getWallpapers();
      setCatalogues(data);
    } catch (err) {
      setError(err.message || "Unable to load catalogues");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/wallpapers/admin/login", { replace: true });
      return;
    }

    loadCatalogues();
  }, [token, navigate]);

  const handleUpload = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim() || !category || !pricePerRoll || !pdf) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(pricePerRoll) < 0) {
      setError("Please enter a valid roll price.");
      return;
    }

    if (pdf.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("category", category);
    formData.append("description", description);
    formData.append("pricePerRoll", pricePerRoll);
    formData.append("pdf", pdf);

    try {
      setUploading(true);

      const result = await uploadWallpaper(formData, token);

      setMessage(result.message || "Catalogue uploaded successfully.");

      setName("");
      setCategory("PVC Wallpapers");
      setDescription("");
      setPricePerRoll("");
      setPdf(null);

      event.target.reset();

      await loadCatalogues();
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this wallpaper catalogue?"
    );

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await deleteWallpaper(id, token);

      setMessage("Catalogue deleted successfully.");

      await loadCatalogues();
    } catch (err) {
      setError(err.message || "Unable to delete catalogue.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("wallpaperAdminToken");
    navigate("/wallpapers/admin/login", { replace: true });
  };

  return (
    <main className="wp-system-page wp-admin-page">
      <section className="wp-admin-header">
        <div className="wp-admin-heading">
          <span className="wp-eyebrow">SIVENTHRA ADMINISTRATION</span>

          <h1 className="wp-main-title">
            Wallpaper Catalogue Manager
          </h1>

          <p className="wp-subtitle">
            Upload PDF catalogues, manage categories and set roll pricing.
          </p>
        </div>

        <button
          type="button"
          className="wp-secondary-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </section>

      <section className="wp-admin-form-section">
        <div className="wp-section-heading">
          <span className="wp-eyebrow">NEW CATALOGUE</span>

          <h2 className="wp-section-title">
            Upload Wallpaper PDF
          </h2>

          <p className="wp-muted-text">
            Add a catalogue and set its category and selling price.
          </p>
        </div>

        <form className="wp-admin-form" onSubmit={handleUpload}>
          <div className="wp-form-grid">
            <div className="wp-form-field">
              <label className="wp-form-label">
                Catalogue Name *
              </label>

              <input
                className="wp-form-input"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Example: Premium PVC Collection"
                required
              />
            </div>

            <div className="wp-form-field">
              <label className="wp-form-label">
                Wallpaper Category *
              </label>

              <select
                className="wp-form-input"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              >
                {wallpaperCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="wp-form-field">
              <label className="wp-form-label">
                Price Per Roll (₹) *
              </label>

              <input
                className="wp-form-input"
                type="number"
                min="0"
                step="0.01"
                value={pricePerRoll}
                onChange={(event) => setPricePerRoll(event.target.value)}
                placeholder="Example: 1500"
                required
              />
            </div>

            <div className="wp-form-field">
              <label className="wp-form-label">
                PDF Catalogue *
              </label>

              <input
                className="wp-form-input wp-file-input"
                type="file"
                accept="application/pdf,.pdf"
                onChange={(event) =>
                  setPdf(event.target.files?.[0] || null)
                }
                required
              />
            </div>

            <div className="wp-form-field wp-full-width">
              <label className="wp-form-label">
                Description
              </label>

              <textarea
                className="wp-form-input wp-form-textarea"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe this wallpaper collection..."
                rows="4"
              />
            </div>
          </div>

          {message && (
            <p className="wp-success-message">{message}</p>
          )}

          {error && (
            <p className="wp-error-message">{error}</p>
          )}

          <button
            className="wp-primary-button"
            type="submit"
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Catalogue"}
          </button>
        </form>
      </section>

      <section className="wp-admin-list-section">
        <div className="wp-section-heading">
          <span className="wp-eyebrow">YOUR COLLECTIONS</span>

          <h2 className="wp-section-title">
            Uploaded Catalogues ({catalogues.length})
          </h2>
        </div>

        {loading ? (
          <p className="wp-muted-text">Loading catalogues...</p>
        ) : catalogues.length === 0 ? (
          <div className="wp-empty-state">
            No wallpaper catalogues uploaded yet.
          </div>
        ) : (
          <div className="wp-admin-catalogue-grid">
            {catalogues.map((catalogue) => (
              <article
                className="wp-admin-catalogue-card"
                key={catalogue._id}
              >
                <div className="wp-catalogue-card-top">
                  <span className="wp-category-badge">
                    {catalogue.category || "Other"}
                  </span>

                  <span className="wp-pdf-label">PDF</span>
                </div>

                <h3 className="wp-card-title">
                  {catalogue.name}
                </h3>

                <p className="wp-muted-text">
                  {catalogue.description || "No description available."}
                </p>

                <div className="wp-price-display">
                  ₹
                  {Number(catalogue.pricePerRoll || 0).toLocaleString(
                    "en-IN"
                  )}
                  <span className="wp-price-unit"> / roll</span>
                </div>

                <p className="wp-file-name">
                  {catalogue.originalFileName}
                </p>

                <button
                  type="button"
                  className="wp-danger-button"
                  onClick={() => handleDelete(catalogue._id)}
                >
                  Delete Catalogue
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default WallpaperAdmin;