export const formatRating = (rating) => {
  const value = Number(rating);
  return Number.isFinite(value) ? value.toFixed(1) : '0.0';
};

export const formatBookCount = (count) => `${count} buku`;

export const getInitials = (title) => {
  if (!title) return 'B';
  return title
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};
