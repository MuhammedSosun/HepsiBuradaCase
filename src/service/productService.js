export async function fetchProducts() {
  const API_URL = import.meta.env.VITE_API_URL;
  const requestUrl = `${API_URL}/products`;

  const response = await fetch(requestUrl);

  if (!response.ok) {
    throw new Error(`HTTP hata kodu: ${response.status}`);
  }

  const responseText = await response.text();

  try {
    return JSON.parse(responseText);
  } catch (error) {
    console.error("JSON parse hatası. Gelen veri JSON değil:", error);
    throw new Error("API JSON yerine farklı bir içerik döndü");
  }
}
