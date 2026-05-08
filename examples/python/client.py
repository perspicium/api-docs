import os
from typing import Any

import requests


BASE_URL = "https://perspicium.com/api/v0"


class PerspiciumError(RuntimeError):
    pass


class PerspiciumClient:
    def __init__(self, api_key: str | None = None, timeout: int = 30):
        self.api_key = api_key or os.environ["PERSPICIUM_API_KEY"]
        self.timeout = timeout

    def get(self, path: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
        response = requests.get(
            f"{BASE_URL}{path}",
            headers={"Authorization": f"ApiKey {self.api_key}"},
            params=params or {},
            timeout=self.timeout,
        )

        try:
            payload = response.json()
        except ValueError as exc:
            raise PerspiciumError(f"Non-JSON response: HTTP {response.status_code}") from exc

        if not response.ok or not payload.get("success"):
            error = payload.get("error", {})
            code = error.get("code", response.status_code)
            message = error.get("message", "Request failed")
            raise PerspiciumError(f"{code}: {message}")

        return payload["data"]


if __name__ == "__main__":
    client = PerspiciumClient()
    print(client.get("/ping"))
    print(client.get("/options/expected-move", {"ticker": "SPY", "range_pct": 1.0}))

