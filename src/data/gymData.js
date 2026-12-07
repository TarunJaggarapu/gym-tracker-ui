export const formatWeight = (weight) => (weight > 0 ? `${weight} lb` : "Bodyweight");

export const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
