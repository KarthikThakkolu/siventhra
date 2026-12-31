const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const handleResponse = async (response, fallbackMessage) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || fallbackMessage);
  }

  return data;
};

export const getWallpapers = async () => {
  const response = await fetch(`${API_URL}/wallpapers`);

  const data = await handleResponse(
    response,
    "Unable to load catalogues"
  );

  return data.catalogues || [];
};

export const adminLogin = async (username, password) => {
  const response = await fetch(`${API_URL}/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  return handleResponse(response, "Login failed");
};

export const uploadWallpaper = async (formData, token) => {
  const response = await fetch(`${API_URL}/wallpapers/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });

  return handleResponse(response, "Upload failed");
};

export const deleteWallpaper = async (id, token) => {
  const response = await fetch(`${API_URL}/wallpapers/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return handleResponse(response, "Delete failed");
};

export const createWallpaperQuotation = async (quotation) => {
  const response = await fetch(`${API_URL}/wallpaper-quotations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(quotation)
  });

  return handleResponse(response, "Quotation failed");
};

export const getPdfUrl = (pdfPath) => {
  const baseUrl = API_URL.replace(/\/api\/?$/, "");

  if (!pdfPath) {
    return "";
  }

  if (pdfPath.startsWith("http://") || pdfPath.startsWith("https://")) {
    return pdfPath;
  }

  return `${baseUrl}${pdfPath.startsWith("/") ? "" : "/"}${pdfPath}`;
};