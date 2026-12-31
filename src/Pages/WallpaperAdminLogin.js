
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../Services/WallpaperApi";

import "./WallpaperAdminLogin.css";

function WallpaperAdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const data = await adminLogin(username, password);

      if (!data || !data.token) {
        throw new Error("Invalid login response. Please try again.");
      }

      sessionStorage.setItem("wallpaperAdminToken", data.token);

      navigate("/wallpapers/admin");
    } catch (error) {
      setMessage(
        error.message || "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wp-admin-page">

      <div className="wp-admin-background">
        <div className="wp-admin-decoration wp-admin-decoration-one"></div>
        <div className="wp-admin-decoration wp-admin-decoration-two"></div>
      </div>

      <div className="wp-admin-layout">

        {/* LEFT BRAND SECTION */}

        <section className="wp-admin-brand-panel">

          <div className="wp-admin-brand">

            <div className="wp-admin-brand-mark">
              S
            </div>

            <div className="wp-admin-brand-details">
              <div className="wp-admin-brand-name">
                SIVENTHRA
              </div>

              <div className="wp-admin-brand-tagline">
                INTERIOR AND DECORS
              </div>
            </div>

          </div>

          <div className="wp-admin-brand-content">

            <div className="wp-admin-overline">
              CREATIVE SPACES, HAPPY FACES
            </div>

            <h1 className="wp-admin-main-heading">
              Manage your wallpaper collections with confidence.
            </h1>

            <p className="wp-admin-brand-description">
              Your central workspace for managing wallpaper catalogues,
              uploading PDF collections and maintaining product pricing.
            </p>

            <div className="wp-admin-feature-list">

              <div className="wp-admin-feature">
                <span className="wp-admin-feature-icon">✦</span>
                <span>Catalogue Management</span>
              </div>

              <div className="wp-admin-feature">
                <span className="wp-admin-feature-icon">✦</span>
                <span>PDF Collection Uploads</span>
              </div>

              <div className="wp-admin-feature">
                <span className="wp-admin-feature-icon">✦</span>
                <span>Pricing & Design Control</span>
              </div>

            </div>

          </div>

          <div className="wp-admin-brand-footer">
            © {new Date().getFullYear()} Siventhra Interior and Decors
          </div>

        </section>

        {/* RIGHT LOGIN SECTION */}

        <section className="wp-admin-form-panel">

          <div className="wp-admin-login-card">

            <div className="wp-admin-login-icon">
              ✦
            </div>

            <div className="wp-admin-form-eyebrow">
              SECURE ADMIN ACCESS
            </div>

            <h2 className="wp-admin-form-title">
              Welcome Back
            </h2>

            <p className="wp-admin-form-description">
              Sign in to access your wallpaper administration dashboard.
            </p>

            <form
              className="wp-admin-form"
              onSubmit={handleLogin}
            >

              <div className="wp-admin-field">

                <label className="wp-admin-label">
                  Username
                </label>

                <input
                  className="wp-admin-input"
                  type="text"
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  placeholder="Enter your username"
                  autoComplete="username"
                  required
                />

              </div>

              <div className="wp-admin-field">

                <label className="wp-admin-label">
                  Password
                </label>

                <input
                  className="wp-admin-input"
                  type="password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

              </div>

              {message && (
                <div className="wp-admin-error">
                  <span className="wp-admin-error-icon">!</span>
                  <span>{message}</span>
                </div>
              )}

              <button
                className="wp-admin-submit"
                type="submit"
                disabled={loading}
              >
                <span>
                  {loading
                    ? "Authenticating..."
                    : "Sign In to Dashboard"}
                </span>

                <span className="wp-admin-submit-arrow">
                  →
                </span>
              </button>

            </form>

            <div className="wp-admin-security-note">
              <span className="wp-admin-security-icon">◆</span>

              <span>
                Protected administrative access
              </span>
            </div>

          </div>

          <div className="wp-admin-mobile-footer">
            SIVENTHRA INTERIOR AND DECORS
          </div>

        </section>

      </div>

    </div>
  );
}

export default WallpaperAdminLogin;
