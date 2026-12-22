const dhaka = { timeZone: "Asia/Dhaka" } as const;

/** 12 Feb 2027, always in Bangladesh time, so the server and the browser agree. */
export function formatDate(value: string | number | Date) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...dhaka,
  });
}