const API_URL = "http://127.0.0.1:8000";

async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh");

  if (!refresh) {
    throw new Error("Нет refresh токена");
  }

  const response = await fetch(`${API_URL}/api/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) {
    throw new Error("Refresh истёк");
  }

  const data = await response.json();
  localStorage.setItem("access", data.access);
  return data.access;
}

function logout() {
  localStorage.clear();
  window.location.href = "/";
}

export async function apiFetch(url, options = {}) {
  let access = localStorage.getItem("access");

  let response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: access ? `Bearer ${access}` : undefined,
    },
  });

  if (response.status !== 401) {
    return response;
  }

  // 🔄 access протух → refresh
  try {
    access = await refreshAccessToken();

    return fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${access}`,
      },
    });
  } catch (err) {
    logout();
    throw err;
  }
}