# Research — Class Staple T-shirt

Draft updated December 9, 2026. Source comparison and Rajveer’s personal source observations are recorded; Jishnu’s source and audience feedback is recorded; the required T-shirt issue count is met; feedback follow-ups remain. These sources were checked after the initial store was built, so they inform a follow-up review rather than explain the historical origin of its design.

## Project links

- [Repository](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage)
- [Store A](https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-a.html) and [Store B](https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/checkout-b.html)
- [Plan](tshirt-plan.md) and [Build A/B with checks](tshirt-build-ab.md)
- [Published research site](https://rajveer-r-sharma.github.io/Brand-Studio-Webpage/research.html). Jishnu’s source/audience feedback is recorded below; the required T-shirt issue count is met; feedback follow-ups remain.

## Three original clothing sources

Checked December 9, 2026, through the original pages' retrieved text. Observations below are the assistant's source checks, not Rajveer's personal browsing or customer interviews. Dynamic controls and visual appearance were not tested. Product-performance claims belong to the retailers and are not independently verified.

| Source and date checked                                                                                                                 | Observation from original page                                                                                                                                                                                                                                       | Interpretation for Class Staple                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [UNIQLO men's T-shirts](https://www.uniqlo.com/us/en/men/tops/t-shirts), December 9, 2026                                               | Category copy emphasizes everyday comfort, layering and versatility. Product entries include price and size range, and sorting includes price. The retrieved text inconsistently says zero results while also listing products, so no inventory conclusion is drawn. | Familiar everyday use and visible purchase information can make a basic tee easier to understand. This fits the existing school-outfit direction, but customer preference remains untested.                                                                |
| [Everlane Essential Organic Crew, White](https://www.everlane.com/products/mens-essential-organic-crew-uniform-white), December 9, 2026 | The page describes the tee as suitable for layering, has a fit section and size guide, and offers a styling-advice chat link.                                                                                                                                        | Clothing advice can accompany product choices. Our existing free navy/black pairing advice serves a similar information need without requiring a chat. This is a comparison after implementation, not a claim that Everlane inspired the original feature. |
| [ASKET T-Shirt, White](https://www.asket.com/en-us/mens-t-shirt-white), December 9, 2026                                                | The page separates size and length choices and supplies garment measurements and instructions for comparing an item already owned.                                                                                                                                   | A size letter alone may leave fit questions unanswered. Proposed follow-up: clarify the limits of the demo sizes now; add a real measurement chart only if genuine product specifications become available.                                                |

## Rajveer's personal source observations

Checked December 9, 2026. Rajveer reported these observations and explicitly approved this summary before it was saved. These are personal source checks, not customer interviews.

| Original page                                                                                                          | What Rajveer reported                                                                                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ASKET T-Shirt, White](https://www.asket.com/en-us/mens-t-shirt-white)                                                 | Garment measurements and length options, with guidance for comparing a shirt already owned. The measurements belong to ASKET's product and must not be copied as Class Staple specifications.                                                                               |
| [UNIQLO product E455365](https://www.uniqlo.com/us/en/products/E455365-000/00?colorDisplayCode=09&sizeDisplayCode=003) | After clicking Add to cart, he saw “Frequently bought together” suggestions. He did not identify a comparison tool. He liked that browsing other shirts was optional rather than required. This is the product page visited, separate from the category page checked above. |
| [Everlane Essential Organic Crew, White](https://www.everlane.com/products/mens-essential-organic-crew-uniform-white)  | A size guide with measurements, color choices and size options helped him judge which shirt might suit him.                                                                                                                                                                 |

The optional product-suggestion idea is saved for later because this demo sells one shirt. It does not replace the existing styling advice or authorize fabricated “frequently bought” claims for Class Staple. The size clarification is the current follow-up design change.

## Two positions and two shopper hypotheses

| Direction                                        | Shopper and need                                                                                               | Promise and risk                                                                                                                                                                |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Everyday school staple — chosen earlier          | High school/college student who wants a simple outfit, confidence and easy coordination with existing trousers | A white tee that goes with what they already wear to class. Avoid assuming all students have the same taste or budget.                                                          |
| Fit-focused wardrobe basic — comparison proposal | Shopper building a small wardrobe who wants clear measurements and evidence of material quality                | Emphasize fit information and documented product facts. This would need real measurements and material evidence we do not have. This shopper is a hypothesis, not an interview. |

The chosen audience and promise come from the earlier Brand Studio work. Rajveer preferred a simple modernist layout because it supports confidence without feeling flashy. Brand personality: approachable, practical and understated (Everyperson direction from the existing brief). Navy/white, readable type and clear hierarchy support that intended impression. The alternative remains a comparison, not a new chosen brand.

## Honest persuasion

- Free navy/black outfit advice gives useful information before any purchase action (reciprocity).
- An optional styling choice is retained as an order reminder so the visitor can follow their own preference (consistency).

No fabricated reviews, scarcity, sustainability or comfort-performance claims. The $28 price, customer and order are explicitly fictional. Required size validation is not itself a persuasion principle.

## Finding → choice → assumption → test

- Finding: ASKET provides detailed fit help alongside size selection.
- Approved choice: place this note beside our size selector in both versions: “Demo sizes only. No garment measurements are provided; this is not a real fit recommendation.”
- Assumption: shoppers could otherwise mistake demo size labels for reliable fit information.
- Test: ask a classmate whether the page promises a particular fit, and what information they would need for a real purchase. Check that they understand the demo boundary without coaching.
- Decision status: approved by Rajveer and published in both checkout versions after [PR #7](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/7) merged. The note is linked to the size control with aria-describedby. This is a follow-up source-to-design link, not a retrospective claim about the original build.

## Source and suggestion check

The three original pages were opened, not just search snippets. Older search snippets contained differing promotions/shipping wording, so those details were excluded. Retailer copy and reviews do not establish our shirt's quality, actual customer demand or a conversion improvement. The sources support the presence of everyday-use messaging, styling help and size information only. No audio is included, so no audio transcript is needed.

Codex located and compared sources and drafted this record. Rajveer supplied the audience, visual preference, purchase-layout reasoning and the approved personal checkout checks documented in Build A/B. His approved personal observations of all three sources are recorded above. Expected benefit of the approved note: help shoppers distinguish demo labels from real measurements or a calculated fit recommendation. Placement beside the selector may help people notice it; actual reading and comprehension have not been measured.

## Peer review and submission gaps

I reviewed and approved this feedback summary before publication. Jishnu identified my audience as high school and college students who want a simple shirt that matches their outfits. He opened ASKET and said its garment measurements show why my demo-size disclaimer is important. He suggested checking whether shoppers can see the disclaimer clearly. The follow-up visibility check is recorded below.

The T-shirt issue count is now met: Jishnu opened four issues on my project, and I opened three on his. Issue counts do not establish that every review and retry is complete.

| Feedback on my T-shirt                                                                                                            | Current decision and follow-up                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [#25: preview colors do not match the caption](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/25)                | Fix implemented and published through [PR #29](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/29). Jishnu’s visual retry of Navy and Black is pending.                      |
| [#26: logo is difficult to read in dark settings](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/26)             | Keep the existing logo design and add a light background inside the image so the navy mark stays readable on a darkened page. Fix prepared; publication and Jishnu’s visual retry pending. |
| [#27: unexplained Version A/B wording in the product section](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/27) | Decision and follow-up pending.                                                                                                                                                            |
| [#28: homepage demo bag lacks prices and totals](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/28)              | Decision and follow-up pending. This concerns the original homepage bag, separate from the two checkout demos.                                                                             |

My feedback on Jishnu’s T-shirt project:

- [#4: clarify missing garment measurements beside the sizes](https://github.com/JishnuMukh/IS117-brand-studio/issues/4).
- [#5: explain that a new order replaces the previous saved order](https://github.com/JishnuMukh/IS117-brand-studio/issues/5).
- [#6: confirm before clearing a saved order](https://github.com/JishnuMukh/IS117-brand-studio/issues/6).

Jishnu reports implementing all three changes and has closed these issues. His comments invite my retry; no completed personal retry is recorded yet. Closed status alone is not evidence that I retested them.

Before submission: record decisions on the remaining feedback, link completed retries or clearly identify pending requests, and submit the direct Research link with a note on remaining gaps. The assignment asks students waiting on a reviewer to contact Professor Williams; no contact or Canvas submission is claimed.

## Disclaimer visibility follow-up

I reviewed and approved this summary before publication: I asked a classmate who had not been told about the note what the page said about fit. He reported noticing the disclaimer and understanding that the demo provides no real garment measurements. He found it visible enough. This is one classmate’s feedback, not proof that every shopper will notice it.

This result supports keeping the current disclaimer placement for now. No completion time, reviewer name or specific checkout version was supplied, so this record does not claim a test of both versions. The required T-shirt issue count is met; feedback follow-ups remain.
