
/* =========================================================
   SIVENTHRA - WALLPAPER API
   Production + Local Development
========================================================= */

// Production API URL must be configured in Netlify.
// Localhost is used only during local development.

const configuredApiUrl = process.env.REACT_APP_API_URL?.trim();

const API_URL = (
  configuredApiUrl ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api"
    : "")
).replace(/\/+$/, "");

const getApiUrl = () => {
  if (!API_URL) {
    throw new Error(
      "Backend API URL is missing. Please configure REACT_APP_API_URL in Netlify."
    );
  }

  return API_URL;
};

/* =========================================================
   RESPONSE HANDLER
========================================================= */

const handleResponse = async (response, fallbackMessage) => {
  const responseText = await response.text();

  let data = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch (error) {
    throw new Error(
      "Invalid server response. Please check your backend deployment."
    );
  }

  if (!response.ok) {
    throw new Error(
      data.message || `${fallbackMessage} (${response.status})`
    );
  }

  return data;
};

/* =========================================================
   COMMON FETCH HANDLER
========================================================= */

const apiRequest = async (endpoint, options = {}, fallbackMessage = "API request failed") => {
  const url = `${getApiUrl()}${endpoint}`;

  try {
    const response = await fetch(url, options);

    return await handleResponse(response, fallbackMessage);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Cannot connect to Siventhra server. Check your backend URL, server status and CORS settings. API: ${url}`
      );
    }

    throw error;
  }
};

/* =========================================================
   GET WALLPAPER CATALOGUES
========================================================= */

export const getWallpapers = async () => {
  const data = await apiRequest(
    "/wallpapers",
    {
      method: "GET",
      headers: {
        Accept: "application/json"
      },
      cache: "no-cache"
    },
    "Unable to load wallpaper catalogues"
  );

  return data.catalogues || [];
};

/* =========================================================
   ADMIN LOGIN
========================================================= */

export const adminLogin = async (username, password) => {
  return apiRequest(
    "/admin/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    },
    "Login failed"
  );
};

/* =========================================================
   UPLOAD WALLPAPER PDF
========================================================= */

export const uploadWallpaper = async (formData, token) => {
  return apiRequest(
    "/wallpapers/upload",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    },
    "Wallpaper upload failed"
  );
};

/* =========================================================
   DELETE WALLPAPER CATALOGUE
========================================================= */

export const deleteWallpaper = async (id, token) => {
  return apiRequest(
    `/wallpapers/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json"
      }
    },
    "Unable to delete wallpaper"
  );
};

/* =========================================================
   CREATE WALLPAPER QUOTATION
========================================================= */

export const createWallpaperQuotation = async (quotation) => {
  return apiRequest(
    "/wallpaper-quotations",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(quotation)
    },
    "Unable to create wallpaper quotation"
  );
};

/* =========================================================
   GENERATE PDF URL
========================================================= */

export const getPdfUrl = (pdfPath) => {
  if (!pdfPath) {
    return "";
  }

  const backendUrl = getApiUrl();
  const backendOrigin = new URL(backendUrl).origin;

  const cleanPath = String(pdfPath).trim();

  // Existing absolute URLs
  if (/^https?:\/\//i.test(cleanPath)) {
    const parsedUrl = new URL(cleanPath);

    // Repair old locally stored localhost PDF URLs.
    if (
      parsedUrl.hostname === "localhost" ||
      parsedUrl.hostname === "127.0.0.1"
    ) {
      return `${backendOrigin}${parsedUrl.pathname}${parsedUrl.search}`;
    }

    return cleanPath;
  }

  // Relative PDF paths
  const normalizedPath = cleanPath.startsWith("/")
    ? cleanPath
    : `/${cleanPath}`;

  return `${backendOrigin}${normalizedPath}`;
};
