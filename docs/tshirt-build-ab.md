# Build A/B — T-shirt

December 9, 2026. [Plan](tshirt-plan.md) · [Implementation and review: PR #6](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/6) · [Tracking issue #5](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/5).

## Versions and setup

A is public/checkout-a.html (choices and confirmation on one page). B is public/checkout-b.html (choose, review, confirm). Both share orders.js, checkout.js, data and history. The original storefront links to both.

PR #6 was approved and merged on December 9, 2026. Deployment is tracked in [the publishing workflow](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/48387964085). Pages routes:

- https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-a.html
- https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-b.html

Clone the repository, check out feature/tshirt-checkout-ab, use Node 22.16+ or 24+, run npm ci and npm run preview. Open the printed local address with /checkout-a.html or /checkout-b.html. Run npm run check for verification; install Chromium with npm run setup:browser if needed.

## Checks actually run

[Passing GitHub workflow](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/48387246699), commit 25d462f:

- Formatting, JavaScript/HTML/CSS lint and all 13 rule/server tests passed.
- All 17 Chromium browser tests passed, including six new A/B checkout tests.
- For both versions: missing size is rejected; M/2 is changed to L/3; the $84.00 total and generated reference remain after reload and appear in the other version's history.
- Both versions: a 375px viewport has no horizontal overflow and axe reports no automatically detected accessibility violations.
- Both versions: blocked storage shows failure, not a saved-order confirmation.
- Rule tests reject invalid quantity, damaged history and tampered totals; new orders receive different references.

The assistant's separate local visual preview timed out. Automated checks are not a real classmate review or full accessibility assessment. The learner-reported checks below supplement automation; a separate independent visual review remains limited.

## Choice and contribution

Rajveer prefers A because all the information is visible, correction stays on the same page and there are fewer navigation steps. Faster use remains a hypothesis until measured. Codex implemented the shared order logic, layouts and tests from the approved plan. No real payment, delivery or customer data collection is included.

## Peer comparison and Improve

Pending: a real classmate completes the same size/quantity purchase in both versions, records reference/total, reloads and finds both unchanged. Record hesitation, timing if available and preferred version. Then link a meaningful fix to their issue and have the same reviewer retry. Do not close feedback before the retry. The final launch choice after peer review is pending.

## Learner checks — December 9, 2026

Rajveer reviewed and approved this summary before publication. These are his reported results, not a classmate review:

- Both versions: ordered two medium white shirts for $56.00, reloaded, and confirmed the same order reference and total remained in Order history. Exact reference values were not collected in the chat.
- Both versions: leaving size unselected showed a size error and did not add an order. A showed “Choose a size before continuing”; B blocked review as expected.
- Both versions: at a narrow width, he could reach size, quantity, total, confirmation and Order history without cut-off content or sideways scrolling. Device and exact viewport were not specified.
- Both versions: he confirmed keyboard checkout worked and focus was visible.

The assistant supplied the test steps. Real classmate comparison, feedback-driven improvement and retry remain pending.
