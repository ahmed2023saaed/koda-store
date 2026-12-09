export function groupCategories(products = []) {
  const counts = new Map();

  products.forEach((p) => {
    if (!p?.category) return;
    counts.set(p.category, (counts.get(p.category) || 0) + 1);
  });

  return [...counts].map(([name, count]) => ({ name, count }));
}

export function capitalize(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1);
}