# Improve — T-shirt

Updated December 9, 2026. The confirmation improvement is published through PR #12, and saved-order deletion through PR #15. Jishnu’s successful retry was reported in this chat; I reviewed and approved the summary below before publication.

## Version and feedback

I chose Version A after comparing both versions with Jishnu Mukherjee (@JishnuMukh). He completed the same purchase in both without coaching and found the same reference and total after reloading. He preferred A for easier navigation, with no hesitation. In B, the extra steps initially left him unsure whether his order had saved. I relayed his feedback and approved the summary in [PR #10](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/10). Exact peer order values and timing were not supplied.

- [Implementation: PR #12](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/12)
- [Feedback and retry tracking: issue #11](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/11)
- [Build A/B record](tshirt-build-ab.md)
- [Version A](https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-a.html)
- [Version B](https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-b.html)
- [Repository and setup](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage)

## Decision and change

Decision: fix. Uncertainty about completion can lead someone to repeat an order even when storage worked. The change makes the completion state visually distinct from the review step in both versions, using their shared code.

After saving succeeds, show a prominent “Your demo order is saved” heading, a separate reference and total, and a “View saved order in history” link. Hide the earlier choice/review controls and focus the confirmation. “Start another demo order” still resets the form while retaining saved history. Nothing is charged. If storage fails, show an error and no success confirmation.

This is a confirmation clarity improvement, not a claim that real duplicate payments are prevented. Codex implemented the change and checks after I approved the improvement.

## Checks

The browser checks cover both versions: review alone creates no order or success message; confirmation matches the saved reference and total; the history link receives keyboard focus at its destination; starting another order resets the form without adding an extra saved order; reload retains the original reference/total; blocked storage never claims success. Narrow-layout and automated accessibility checks include the successful confirmation state. Local formatting/lint and all 13 rule/server tests passed. Local automated browser checks could not start because Chromium launch was denied by the environment. The [full GitHub checks passed for implementation commit 658da6f](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/48414170353), including the extended checkout tests. The assistant also inspected B’s confirmation in the available browser, followed its history link and verified the same reference and $56 total after reload. A’s confirmation was readable at 375px, and starting another order reset the form and focused Size. These are assistant checks, not Jishnu’s retry.

## Same-reviewer retry — reported December 9, 2026

I reviewed and approved this summary before publication. I relayed this feedback from Jishnu Mukherjee (@JishnuMukh); the assistant did not observe the session.

- Jishnu retried both versions without coaching after the improvement was published.
- He said the clearer saved-order message and the option to view the saved order in history made it clear that the order was saved.
- He pointed to the message: “You're finished. Nothing was charged. Your order is saved in this browser. Reload and find the same reference and total in Order history.”
- He reported that nothing was confusing.
- After reloading both versions, the same order reference and total remained.

This supports resolving the reported confirmation confusion for this reviewer. It is one person's feedback, not a measured improvement for all shoppers. Exact retry order values and elapsed time were not supplied. Version A remains my choice; both versions remain available.

## Offer explanation

I reported that Jishnu explained the offer as “$28 white shirt for each.” This identifies a white shirt priced at $28 per item. The store is a demo and takes no payment.

## Saved-order deletion and retry

[Issue #14](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/14) tracks removing individual saved demo orders. [PR #15](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/15) adds a Delete saved order button in both versions. Confirmation identifies the reference and total; cancel keeps the record. Successful deletion removes only that record from browser storage. Other orders retain their original references and totals. Storage failures do not report successful deletion. This deletes a whole saved demo order, not one shirt from a completed order.

Learner-reviewed retry summary: Jishnu tested both versions. Canceling deletion kept the order. Confirming deletion removed it after reload, while other orders kept their original references and totals. I reported these results and approved this summary before publication. The assistant did not observe this session.

Formatting, lint and all 15 rule/server tests passed. The [full GitHub checks passed on the merged change](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/48427352193), including browser tests for cancellation, deletion, reload and shared history. Both published checkout pages and shared scripts matched the checked implementation. Codex implemented the change and automated checks; the real reviewer retry is recorded separately above.

## Reciprocal review and submission

### Comparison of Jishnu’s versions

I reviewed and approved this summary before publication: Version A starts with everyday situations. Version B starts with the price, sizes and a free checklist. I found B easier in both rounds because the price and sizes came first. Jishnu chose B as his final version.

This comparison concerns Jishnu’s T-shirt store. My own Class Staple choice remains Version A.

The [existing reciprocal-review record](https://rajveer-r-sharma.github.io/ux-portfolio/improve/) includes the review of Jishnu’s T-shirt store, his quantity and Remove one changes, and the successful retry. The earlier role-swap-pending note is superseded by that record.

The offer explanation, feedback, published changes, retries and reciprocal review are recorded. No Canvas submission is claimed for this checkpoint.
