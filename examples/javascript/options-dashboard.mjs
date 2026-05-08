import { perspiciumGet } from "./client.mjs";

const ticker = process.argv[2] || "SPY";

const [expectedMove, iv, openInterest, gex] = await Promise.all([
  perspiciumGet("/options/expected-move", { ticker, range_pct: 1.0 }),
  perspiciumGet("/options/iv", { ticker, range_pct: 0.15 }),
  perspiciumGet("/options/open-interest", { ticker, basis: "open_interest", range_pct: 0.25 }),
  perspiciumGet("/greeks/gex", { ticker, basis: "open_interest", range_pct: 1.0 }),
]);

console.log({
  ticker,
  spot: expectedMove.spot,
  expirations: iv.expirations.slice(0, 5),
  openInterestRows: openInterest.strike_summary.length,
  zeroLevel: gex.zero_level,
});

