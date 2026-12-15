# QA work sample: checkout and AI review queues

**Sheikh Muhammad Bilal · Software QA portfolio**

This sample covers two project demos: a public React storefront and a local AI-assisted inquiry review workflow. Browser observations below come from an AI-assisted QA review. The workflow examples use fictional inputs. Neither demo handles real orders, payments, or customer outreach.

## Three runnable QA labs

Each lab is a separate, self-contained synthetic project. The READMEs explain what was run and what the test does not establish.

| Sample | Verified evidence |
| --- | --- |
| [Relay Inbox: browser QA](https://github.com/Bilalshaikh32/Bilal_Portfolio/tree/6fe97218bff251477e8b2d08b4e38d62571fc89e/browser-qa-lab) | Local Playwright checks passed at 1440×900 and 390×844 in Chromium: combined filters, dialog keyboard navigation, simulated load-error recovery and ticket status changes. [QA report](https://github.com/Bilalshaikh32/Bilal_Portfolio/blob/6fe97218bff251477e8b2d08b4e38d62571fc89e/browser-qa-lab/QA.md) documents a reproduced filter-label issue and retest. |
| [AI Response QA Lab](https://github.com/Bilalshaikh32/Bilal_Portfolio/tree/8927b96413f40be1093d3deab429d28282905e28/ai-response-qa-lab) | 9 automated tests passed. The intentionally failing canned reply omitted escalation and made an unsupported replacement promise. This is deterministic rubric checking, not live model evaluation. |
| [Inquiry API and SQLite lab](https://github.com/Bilalshaikh32/Bilal_Portfolio/tree/qa/local-inquiry-evidence-lab/qa-lab) | 6 Python tests and 15 Newman assertions passed; SQL verified one unchanged row and no invalid rows. |

The lab code is available on public review branches, not deployed services. The implementation and verification are AI-assisted portfolio work.

## Test results at a glance

| Case | Test | Expected | Observed |
| --- | --- | --- | --- |
| WEB-01 | Fill the cart to the KeyWave 75 stock cap of 7; try to add one more. | Quantity stays at 7 and the app explains why. | **Pass:** quantity stayed at 7, increase was disabled, and a stock-limit notice appeared. |
| WEB-02 | With 6 KeyWave 75 units in the cart, request 2 more. | Only 1 is added, and the notice reflects the partial addition. | **Pass:** quantity reached 7; the notice reported that only 1 unit was added. |
| WEB-03 | Submit checkout with both Email and Street address blank; other fields valid. | Both errors appear, checkout stays blocked, and focus goes to Email, the first invalid field in form order. | **Fail (focus only):** errors appeared, the cart was retained, and focus went to Street address. Reproduced at 1280px and 390px. |
| WEB-04 | Correct the invalid fields and submit with valid demo data. | Simulated receipt appears and cart clears. | **Pass** at 1280px. No real payment or order. |
| API-01 | POST one synthetic JSON inquiry to the local n8n test webhook. | Accepted request creates an item for human review without sending a message. | **Pass:** HTTP 201; the item appeared in the review queue. Tested once through the local webhook. |
| DATA-01 | Send two requests with the same inquiry ID in a separate Python/SQLite harness with a stub draft generator. | One persistent review item, not two. | **Pass in the harness:** 201 for the original request, 200 for the replay, one review row. This does not verify retry behavior in n8n. |
| AI-01 | Review the generated response for the synthetic inquiry in API-01. | Draft only states facts supported by the input. | **Fail (draft content):** it implied a prior customer relationship with no supporting input. The item stayed in human review, and no message was sent. |

Storefront scope: local Chromium/Playwright preview of [revision `fd04b84`](https://github.com/Bilalshaikh32/NEXORA-TECH/tree/fd04b84e198d0da589754e7929117a0266c71ae8). The build and [10 logic tests](https://github.com/Bilalshaikh32/NEXORA-TECH/tree/fd04b84e198d0da589754e7929117a0266c71ae8/tests) passed. This is not cross-browser, deployed-site, or Selenium evidence. The webhook was exercised locally, not through Postman; negative API cases and Postman coverage are proposed rather than reported as completed.

## Bug report WEB-03: checkout skips the first invalid field on focus

**Steps to reproduce**
1. Add one Pulse X1 to the bag. Open checkout.
2. Fill name, phone, city, province and postal code with valid fictional values; leave Email and Street address blank.
3. Select **Place demo order** and check which field receives keyboard focus.

**Expected:** Email receives focus; both validation errors remain visible and there is no receipt.  
**Actual:** Street address receives focus; both errors are visible, the one-item cart stays intact and no receipt appears. With only one field invalid, that field receives focus as expected.

**Impact:** Keyboard users can be moved past the earlier error. Checkout still blocks invalid submissions.  
**Likely cause:** [Checkout](https://github.com/Bilalshaikh32/NEXORA-TECH/blob/fd04b84e198d0da589754e7929117a0266c71ae8/src/pages/Checkout.jsx) chooses the first key in the error object; [validation](https://github.com/Bilalshaikh32/NEXORA-TECH/blob/fd04b84e198d0da589754e7929117a0266c71ae8/src/utils/validation.js) inserts the address group before Email.  
**Fix and retest plan:** Focus the first invalid input in rendered order after validation is painted. Retest Email-only, Street-address-only, both invalid, and valid demo checkout. The [checkout fix PR](https://github.com/Bilalshaikh32/NEXORA-TECH/pull/1) reproduced the original failure, then passed the fix at desktop and mobile viewport widths. The original result above remains the baseline. The proposed fix is not yet merged.

## AI-01: an accepted request can still produce a bad draft

The inquiry reached the review queue and received the highest priority under the demo's fixed rules. That score measures priority, not whether draft claims are true. For a regression check, run a fresh fictional inquiry that specifies no relationship history. Flag any claim about past work and keep any draft pending review. A useful paired test supplies explicit relationship history and checks that the draft does not embellish it. These are proposed follow-up cases, not a claim of automated AI evaluation.

## Example SQL assertion for DATA-01

Illustrative query against an example queue schema; it is not copied from the replay harness. Run after both requests and bind the synthetic inquiry ID as `:inquiry_id`. The assertion passes only when the count is **1** (zero or multiple rows fail).

```sql
SELECT COUNT(*) AS review_count
FROM review_queue
WHERE inquiry_id = :inquiry_id;
```

## Reproduce related checks

- **Web interaction:** [Portfolio filter-focus regression](https://github.com/Bilalshaikh32/Bilal_Portfolio/pull/2) records the failing baseline and seven passing local Chromium checks after the change.
- **API and database:** [Runnable local inquiry lab](https://github.com/Bilalshaikh32/Bilal_Portfolio/tree/qa/local-inquiry-evidence-lab/qa-lab). The lab is a separate synthetic fixture, not the n8n workflow described above. Python HTTP/SQLite integration checks passed **6/6**. Newman 6.2.3 ran the exported Postman collection: **5 requests, 15 assertions, 0 failures**. SQL verified one row for the original ID, the original topic unchanged, and zero invalid rows persisted. No production systems, real records, or outbound communication were used.
