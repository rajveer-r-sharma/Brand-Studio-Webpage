# Plan — T-shirt

December 9, 2026. Builds on the Class Staple Brand Studio decisions. Both demo checkouts are implemented and published; real peer comparison remains pending.

## Shopper and promise

High school and college students who want a simple, comfortable-looking outfit for class without feeling flashy. Promise: a white tee that goes with what they already wear. Comfort is an audience preference, not a verified fabric claim. Keep the approved modernist navy/white design and staple logo.

Two honest persuasion choices remain: useful free outfit advice (reciprocity), and an optional navy/black pairing that is retained with the order as a reminder of the shopper's own choice (consistency). No real sales, payment, scarcity or testimonials.

## Two purchase designs

|                 | A — one page                                                                            | B — steps                                  |
| --------------- | --------------------------------------------------------------------------------------- | ------------------------------------------ |
| Journey         | Choose size/quantity, review total and confirm on one page                              | Choose size/quantity, review, then confirm |
| Benefit to test | Everything visible; correct a choice without going back through steps                   | Focus on one decision at a time            |
| Risk            | More content to scan                                                                    | Extra navigation to correct a choice       |
| Shared content  | Same white tee, $28 fictional unit price, sizes S–XL, quantities 1–10, optional pairing | Identical                                  |

Rajveer prefers A because everything is visible at once, it removes unnecessary clicks, and mistakes can be corrected by scrolling back on the same page. Faster completion is a prediction to test, not a measured result. Both versions will remain available for comparison.

## Tools and saved demo data

Use the existing static HTML/CSS/JavaScript site and GitHub Pages. Shared JavaScript will calculate totals in integer cents, validate input, create a unique demo reference, and save orders in localStorage. Both layouts use one data schema and history. Next.js was chosen for the separate portfolio; the existing store does not need a framework migration.

Save only reference, creation time, size, quantity, unit price, total, optional styling choice and an explicitly fictional demo customer name. No addresses, email, card details, accounts or real payment. The total is quantity × $28; demo shipping and tax are $0, clearly labeled. After reloading in the same browser/origin, Order History reads the same saved reference and total. Browser storage is local and can be cleared; storage failure must show an error rather than promise a saved order.

## User stories and acceptance checks

1. As a student, I want to understand the tee and optional outfit pairing so I can picture it for class. Check the same offer and optional pairing in A and B; the pairing must not change the price.
2. As a shopper, I want to choose a size and quantity and see the total before confirming. Try M and 2 in both versions; expect $56.00. Reject missing size and quantities outside whole numbers 1–10 without adding an order.
3. As a shopper, I want to correct a choice before confirming. Change M/2 to L/1; expect L and $28.00 in the review and resulting order, including after using Back in B.
4. As a demo shopper, I want confirmation and order history after reload. Use only fictional data, copy reference and total, reload, and find both unchanged. Check that A and B share the history.
5. As a keyboard/phone user, I want to complete the purchase without inaccessible controls. Use Tab/Shift+Tab/Enter with visible focus, then a 375px viewport. Check labels, error messages, readable totals and no sideways scrolling.

## React connection

The documentary captions at 9:06–9:43 discuss describing the interface when information changes. Selected size, quantity and order history are examples of changing information. In React these could be state; the current store implements the same rules in plain JavaScript. See the [portfolio documentary section](plan.md#react-documentary-and-one-site-example) for the source and site explanation. Rajveer completed the accepted alternative on December 9 and explained that updating the total from $28 to $56 when quantity changes from one to two tells shoppers what to expect and prevents confusion. The example was supplied before his explanation. Rajveer confirmed the summary is accurate before publication.

## Measure and real review

Measure time to place the same valid demo order and find it after reload in A and B, using a stopwatch and anonymous notes. Record success and hesitation as well as time. No result is claimed yet.

A real classmate must explain a story and how to test it for Plan, then try the same purchase in both versions without coaching for Build. Record the issue, decision, fix and same person's retry for Improve. Choose the launch version after the comparison. Reviewer and results are pending. Contact Professor Williams if waiting on a reviewer, as required; no contact is claimed.

## Sources, assistance and gaps

The existing [SPEC](../SPEC.md) supplies the approved brand choices; the [three dated clothing-source comparisons](tshirt-research.md) and approved personal observations are now recorded. Codex drafted this plan from the assignment and Rajveer's choices and assisted with implementation/checks. No customer interview, measured speed improvement or peer feedback is claimed.
