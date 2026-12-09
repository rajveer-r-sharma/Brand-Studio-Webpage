# Improve — T-shirt

Updated December 9, 2026. Implementation on a review branch; publication and reviewer retry pending.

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

## Same-reviewer retry — pending

After publication, ask Jishnu to repeat the purchase without coaching. Ask afterward how he knew the order was saved, whether any hesitation remained, and whether reload showed the same reference and total. Record his actual response and any remaining issue here and in #11 before closing it. Both versions remain available, with A as the chosen version.

The retry has not happened. Whether Jishnu explained the offer and whether we swapped reviewer roles have not yet been recorded. The original comparison does not establish those details. Improve is not complete until the required review and retry evidence is present. No Canvas submission is claimed for this checkpoint.
