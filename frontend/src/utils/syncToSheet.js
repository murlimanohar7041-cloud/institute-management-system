const SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbwd6dWa2S-sLG02kkBk2Bgx4OgBd3MU3CfzXLpBTwst9FDl82AJB2L6adzIDtqvynoZnw/exec";

const SHEET_WEBHOOK_TOKEN = "YOUR_SAME_SECRET_TOKEN";

function normalizeForSheet(value) {
  if (value && typeof value.toDate === "function") {
    return value.toDate().toISOString();
  }
  if (Array.isArray(value)) {
    return value.map(normalizeForSheet);
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeForSheet(v);
    }
    return out;
  }
  return value;
}

export async function syncDocToSheet(collectionName, docId, data) {
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: SHEET_WEBHOOK_TOKEN,
        collection: collectionName,
        docId,
        data: normalizeForSheet(data || {}),
      }),
    });
  } catch (err) {
    console.warn("Sheet sync failed:", err);
  }
}