export function matchesItaRange(ita, rangeId) {
  if (rangeId === "all") return true;
  if (rangeId === "gt55") return ita > 55;
  if (rangeId === "41to55") return ita >= 41 && ita <= 55;
  if (rangeId === "28to41") return ita >= 28 && ita < 41;
  if (rangeId === "10to28") return ita >= 10 && ita < 28;
  if (rangeId === "lt10") return ita < 10;
  return true;
}

export function filterDataset(records, filters) {
  const { monkBucket, itaRange, source, status, query } = filters;
  const normalizedQuery = query.trim().toLowerCase();

  return records.filter((record) => {
    const monkMatch = monkBucket === "All" || record.monkBucket === monkBucket;
    const itaMatch = matchesItaRange(record.ita, itaRange);
    const sourceMatch = source === "All" || record.source === source;
    const statusMatch = status === "All" || record.status === status;
    const queryMatch =
      normalizedQuery.length === 0 ||
      record.filename.toLowerCase().includes(normalizedQuery) ||
      record.id.toLowerCase().includes(normalizedQuery);

    return monkMatch && itaMatch && sourceMatch && statusMatch && queryMatch;
  });
}
