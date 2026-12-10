# Build A/B — T-shirt

December 9, 2026. [Plan](tshirt-plan.md) · [Implementation and review: PR #6](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/6) · [Tracking issue #5](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/5).

## Versions and setup

A is public/checkout-a.html (choices and confirmation on one page). B is public/checkout-b.html (choose, review, confirm). Both share orders.js, checkout.js, data and history. The original storefront links to both.

PR #6 was approved and merged on December 9, 2026. Deployment is tracked in [the publishing workflow](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/48387964085). Pages routes:

- https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-a.html
- https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-b.html

Clone the repository, check out main, use Node 22.16+ or 24+, run npm ci and npm run preview. Open the printed local address with /checkout-a.html or /checkout-b.html. Run npm run check for verification; install Chromium with npm run setup:browser if needed.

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

**Chosen version: A.** I confirmed this choice after Jishnu’s comparison. Everything is visible on one page, corrections do not require moving between steps, and Jishnu found navigation easier with no hesitation. This supports choosing A; it does not establish a measured speed improvement. Codex implemented the shared order logic, layouts and tests from the approved plan. No real payment, delivery or customer data collection is included.

## Peer comparison and Improve

I reported Jishnu’s comparison on December 9, 2026; see the reviewed record below. I confirmed that he completed both versions without coaching. Feedback issues, fixes and same-person retries are complete and linked in [Improve](tshirt-improve.md). I previously preferred A; his feedback supports my preference.

## Learner checks — December 9, 2026

Rajveer reviewed and approved this summary before publication. These are his reported results, not a classmate review:

- Both versions: ordered two medium white shirts for $56.00, reloaded, and confirmed the same order reference and total remained in Order history. Exact reference values were not collected in the chat.
- Both versions: leaving size unselected showed a size error and did not add an order. A showed “Choose a size before continuing”; B blocked review as expected.
- Both versions: at a narrow width, he could reach size, quantity, total, confirmation and Order history without cut-off content or sideways scrolling. Device and exact viewport were not specified.
- Both versions: he confirmed keyboard checkout worked and focus was visible.

The assistant supplied Rajveer’s personal test steps. Jishnu’s separate comparison is recorded below; the feedback-driven improvements and retries are recorded in [Improve](tshirt-improve.md).

## Jishnu’s comparison — reported December 9, 2026

I reviewed and approved this summary before publication. Reviewer: Jishnu Mukherjee (@JishnuMukh). I relayed Jishnu’s response; the assistant did not observe the session. The actual test date, size, quantity, exact reference values, total and elapsed time were not supplied.

- Jishnu made the same purchase in Version A and Version B.
- Version A: he reported no hesitation and preferred it because navigation was easier.
- Version B: he was initially unsure whether the order was saved because of the extra steps.
- I confirmed that Jishnu reloaded both versions and found the same order reference and total afterward.
- I confirmed that Jishnu completed both versions without anyone guiding him through the steps.

This identifies uncertainty about saved-order status in B, not a reported storage failure. Proposed next step for Improve: make the saved-order confirmation easier to recognize, then ask Jishnu to repeat the task without guidance and describe how he knows it was saved. No implementation, retry or resolved feedback is claimed yet.
