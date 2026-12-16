// External searches contain only the reviewed question, never farm or chat context.
const key = "ask-jacs-search-this-tab";
export function automaticSearch(enabled) {
  try {
    if (enabled !== undefined) sessionStorage.setItem(key, enabled ? "yes" : "no");
    return sessionStorage.getItem(key) === "yes";
  } catch { return false; }
}

export function searchURL(question) {
  const url = new URL("https://www.google.com/search");
  url.searchParams.set("q", question.trim());
  return url.href;
}

export function canAutoSearch(q) {
  return q.length <= 350 && !/@|https?:|www\.|\d{4}|\d[\s().+-]*\d[\s().+-]*\d[\s().+-]*\d|\d+[.]\d{3}|\$|\b(my|our|me|i|phone|email|address|password|account|bank|ledger|gps|coordinates|profit|balance|sales|debt|income|owner|name|medical|patient|token|private)\b/i.test(q);
}

export function needsSearch(question, species, diagnostic, specific) {
  const q=question.toLowerCase();
  if (/\b(latest|today|current|tonight|tomorrow|forecast|news|price[s]?|this week|where can i buy)\b/.test(q)) return true;
  if (diagnostic) return false;
  if (species && !/\b(robotics?|quantum|patent|software|blockchain|copyright)\b/.test(q)) return false;
  if (specific && /\b(irrigation|drip|solar|sigatoka|sps|cahfsa|fao|ffs|gcf|subsidy|incentive|ledger|profit|reserve|budget|sales|ministry)\b/.test(q)) return false;
  return true;
}
