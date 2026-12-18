const isFilled = (value) =>
  value !== null &&
  value !== undefined &&
  String(value).trim() !== "" &&
  String(value).trim() !== "__";

export const workTitle = (work) => (isFilled(work.title) ? work.title : "");

export const workMeta = (work) =>
  [work.year, work.technique, work.size].filter(isFilled).join(" · ");
