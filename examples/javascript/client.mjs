const BASE_URL = "https://perspicium.com/api/v0";

export async function perspiciumGet(path, params = {}) {
  const apiKey = process.env.PERSPICIUM_API_KEY;
  if (!apiKey) {
    throw new Error("Set PERSPICIUM_API_KEY first");
  }

  const url = new URL(`${BASE_URL}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const item of value) url.searchParams.append(key, item);
    } else if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url, {
    headers: { Authorization: `ApiKey ${apiKey}` },
  });
  const payload = await response.json();

  if (!response.ok || !payload.success) {
    const error = payload.error || {};
    throw new Error(`${error.code || response.status}: ${error.message || "Request failed"}`);
  }

  return payload.data;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = await perspiciumGet("/options/uoa", {
    ticker: "TSLA",
    include_0dte: false,
    limit: 50,
  });
  console.log(data.trades);
}

