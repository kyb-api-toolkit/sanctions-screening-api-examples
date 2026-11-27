import json
import os
import sys

import requests

HOST = "sanctions-screening-api4.p.rapidapi.com"
KEY = os.environ.get("RAPIDAPI_KEY")
if not KEY:
    sys.exit("Set RAPIDAPI_KEY first (see README).")

HEADERS = {"x-rapidapi-host": HOST, "x-rapidapi-key": KEY}
BASE = f"https://{HOST}"


def get(path, **params):
    r = requests.get(BASE + path, headers=HEADERS, params=params, timeout=30)
    r.raise_for_status()
    return r.json()


def post(path, body):
    r = requests.post(BASE + path, headers=HEADERS, json=body, timeout=30)
    r.raise_for_status()
    return r.json()


if __name__ == "__main__":
    print("--- single name ---")
    res = get("/search", name="Vladimir Putin", limit=3)
    print(json.dumps(res, indent=2)[:1500])

    print("--- batch ---")
    res = post("/batch", {"names": ["Acme Trading LLC", "Jane Smith"], "limit": 3})
    for block in res["results"]:
        top = block["matches"][0] if block["matches"] else None
        print(block["query"], "->", (top["name"], top["matchScore"]) if top else "no match")
