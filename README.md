# Sanctions Screening API: code examples

> **Two ways to get the data**
> - **Use it in code or automations:** run the Apify Actors from [kyb-api-toolkit on Apify](https://apify.com/kyb-api-toolkit). You pay per result.
> - **Just want the file:** the UK new-company list is a ready CSV/Excel download, $19: [buy it](https://excel1min.gumroad.com/l/uk-companies-list). A free 50-company sample is [here](https://excel1min.gumroad.com/l/uk-companies-sample) (Gumroad asks for an email).
>
> Pick the Actor if you need fresh or repeated runs. Pick the file if you want it once, right now.

Screen names against the OFAC SDN, UN Security Council and EU consolidated sanctions lists. Fuzzy and alias matching with a 0-100 matchScore.

**Subscribe on RapidAPI (free plan: 100 requests/month): https://rapidapi.com/ahmedsaidmorsy206/api/sanctions-screening-api4**

Prefer pay per event? Use the Apify Actor: https://apify.com/kyb-api-toolkit/sanctions-list-screening

## Quick start

1. Open the link above and subscribe to the BASIC (free) plan.
2. Copy your key from the RapidAPI Endpoints tab and export it:

```bash
export RAPIDAPI_KEY="your-key-here"
```

3. Run an example:

```bash
# Python
pip install -r requirements.txt
python example.py

# JavaScript (Node 18+)
node example.mjs
```

Every request sends two headers: `x-rapidapi-host: sanctions-screening-api4.p.rapidapi.com` and `x-rapidapi-key: <your key>`.

## Endpoints

Base URL: `https://sanctions-screening-api4.p.rapidapi.com`

| Endpoint | Purpose |
|---|---|
| `GET /search?name=...&type=...&limit=...` | Screen one name. `type` is optional: Individual, Entity, Vessel, Aircraft. |
| `POST /batch` | Screen up to 20 names. Body: `{"names": [...], "type": "Entity", "limit": 5}` |

Every response includes `dataLastUpdated` per list and an official-source `attribution`.

## Postman

Import [`sanctions.postman_collection.json`](sanctions.postman_collection.json) into Postman, set the `RAPIDAPI_KEY` collection variable, and send the requests.

## Plans

| Plan | Price | Requests / month |
|---|---|---|
| BASIC | Free | 100 |
| PRO | $9.99 | 2,500 |
| ULTRA | $29 | 15,000 |
| MEGA | $79 | 75,000 |

All plans have a hard limit. Current plans and prices are on the [RapidAPI listing](https://rapidapi.com/ahmedsaidmorsy206/api/sanctions-screening-api4).

## Notes

Treat a high `matchScore` as a lead to review, not a legal determination. Verify matches against the official lists. Results are informational screening aids, not legal advice.

## KYB & Compliance bundle

These three APIs work well together:

- [EU VAT & LEI Validator](https://rapidapi.com/ahmedsaidmorsy206/api/eu-vat-and-lei-validator)
- [UK Company KYB API](https://rapidapi.com/ahmedsaidmorsy206/api/uk-company-kyb-api)

## License

MIT
