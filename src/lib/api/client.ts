export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const token = getAccessToken();

  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  

  if (response.status === 401) {
    if (typeof window !== "undefined") {
      document.cookie =
        "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      window.location.href = "/login";
    }
  }

  try {
    return await response.json();
  } catch {
    return { error: "Invalid JSON response" };
  }
}

function getAccessToken() {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(/(^| )accessToken=([^;]+)/);
  return match ? match[2] : null;
}
