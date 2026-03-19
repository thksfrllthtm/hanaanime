export function getAverageRating(rating?: {
  average?: number | null;
  shikimori_rating?: number | null;
  kp_rating?: number | null;
  myanimelist_rating?: number | null;
  worldart_rating?: number | null;
}): number {
  if (!rating) return 0;

  const detailed = [
    rating.shikimori_rating,
    rating.kp_rating,
    rating.myanimelist_rating,
    rating.worldart_rating, // 👈 добавили
  ].filter((r): r is number => r != null && r > 0);

  if (detailed.length > 0) {
    return detailed.reduce((sum, r) => sum + r, 0) / detailed.length;
  }

  return rating.average || 0;
}