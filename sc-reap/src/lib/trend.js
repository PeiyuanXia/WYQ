const randomOffset = (seed) => ((seed * 13) % 9) - 4;

export const buildTrendSeries = (history, currentScore) => {
  const records = history.slice(0, 10).reverse();
  const fallback = Array.from({ length: 10 }, (_, index) => ({
    label: `T-${9 - index}`,
    score: Math.max(0, Math.min(100, currentScore + randomOffset(index + 1))),
    congestion: Math.max(0, Math.min(100, currentScore + randomOffset(index + 3))),
    weather: Math.max(0, Math.min(100, currentScore - 15 + randomOffset(index + 7))),
    political: Math.max(0, Math.min(100, currentScore - 20 + randomOffset(index + 11)))
  }));

  if (records.length === 0) return fallback;

  return records.map((item, index) => {
    const factors = Array.isArray(item.factors) ? item.factors : [];
    const get = (name, fallbackValue) =>
      factors.find((f) => f.name === name)?.value ?? fallbackValue;
    return {
      label: `R-${index + 1}`,
      score: item.score,
      congestion: get("拥堵", item.score),
      weather: get("气候", Math.max(0, item.score - 10)),
      political: get("政治", Math.max(0, item.score - 15))
    };
  });
};
