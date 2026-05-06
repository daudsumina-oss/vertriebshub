// jsonbin.js – simple wrapper for jsonbin.io
// Replace the placeholders with your actual Bin ID and Public API Key.

export const BIN_ID = "YOUR_BIN_ID"; // e.g. 5f9c4e2a8e1c2a001c7b9d4e
export const API_KEY = "YOUR_PUBLIC_API_KEY"; // from jsonbin.io account

const BASE_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

/** Load the entire data array (vertriebler) from jsonbin */
export async function loadData() {
  try {
    const resp = await fetch(BASE_URL, {
      method: "GET",
      headers: { "X-Master-Key": API_KEY }
    });
    if (!resp.ok) throw new Error(`Failed ${resp.status}`);
    const json = await resp.json();
    // json.record should contain the stored object, e.g. { vertriebler: [] }
    return json.record.vertriebler || [];
  } catch (e) {
    console.error("jsonbin load error", e);
    return [];
  }
}

/** Save the whole vertriebler array back to jsonbin */
export async function saveData(dataArray) {
  try {
    const payload = { vertriebler: dataArray };
    const resp = await fetch(BASE_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": API_KEY
      },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error(`Failed ${resp.status}`);
    return true;
  } catch (e) {
    console.error("jsonbin save error", e);
    return false;
  }
}
