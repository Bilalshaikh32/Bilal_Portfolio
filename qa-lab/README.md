# QA lab: inquiry API and SQLite verification

This is an AI-assisted, local practice fixture for Bilal's QA portfolio. It is separate from LeadFlow AI and the n8n workflow. The server accepts fictional inquiry IDs and topics on `127.0.0.1` only. Nothing is sent to an external service. This example is not intended for production use.

## Run the verified tests

From this directory, with Python 3.10+ (no Python packages required):

```sh
python verify.py -v
```

On Windows, use `py -3` in place of `python` if that is your Python launcher. The tests open an actual localhost server on a free port and use isolated temporary SQLite databases.

| Test path | Expected | Observed |
| --- | --- | --- |
| Create, replay, then reuse the ID with a changed topic | 201, 200, 409; exactly one unchanged SQLite row | Pass |
| Missing topic, wrong field type | 422 for both; database stays empty | Pass |
| Malformed JSON, wrong content type, wrong path | 400, 415, 404 respectively; database stays empty | Pass |

**Recorded verification:** 6/6 Python tests passed on Python 3.12.16. Separately, a local Node smoke adapter ran the five exported collection requests and their three assertions per request against the live loopback fixture: 15/15 passed, with SQL output `(1, 1, 0)`. Postman Desktop and Newman were not run in this environment.

## Try the Postman collection

1. Start the fixture with a fresh database path: `python server.py --db postman-run-01.sqlite3`.
2. Import [the collection](inquiries.postman_collection.json) into Postman Desktop. Run the five requests in order, once, with default collection variables. The URL is `http://127.0.0.1:8765/inquiries`. Start with a new database filename on every subsequent run, or change `inquiryId` to a new short value and pass that ID to step 3.
3. From a separate terminal, run `python verify.py --postman-db postman-run-01.sqlite3 --id qa-postman`. [The SQL query](assertions.sql) checks the exact fixture ID, the original topic and the absence of the missing-topic row. Its expected output is **(1 matching row, 1 unchanged original topic, 0 invalid rows persisted)**.
4. Stop the server with Ctrl+C. Keep generated databases out of version control.

If Newman is already installed, step 2 can also be run from this directory with:

```sh
newman run inquiries.postman_collection.json
```

This lab demonstrates test design, HTTP assertions and database verification. It does not establish production, concurrency, security or performance coverage.
