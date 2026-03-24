export function getProductsFromStorage() {
  const localData = localStorage.getItem("products");

  if (!localData) return null;

  try {
    return JSON.parse(localData);
  } catch (error) {
    console.error("localStorage parse hatası:", error);
    return null;
  }
}

export function saveProductsToStorage(products) {
  localStorage.setItem("products", JSON.stringify(products));
}
