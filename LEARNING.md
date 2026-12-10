# Conversation evidence

AI-drafted task evidence. This summary may be public with the repository. The learner reviewed it and confirmed its accuracy.

- **Feature:** BRAND-001
- **Date:** 2026-11-09 through 2026-11-16
- **Conversation context available:** This chat, from setup through brand choices and browser observations.
- **Review status:** Reviewed by learner; explicitly confirmed accurate before publication.

## Student contributions

| Checkpoint                                   | Actual student words or labeled paraphrase                                                                                                                                                              | Assistance supplied                                                                                                                                    | Evidence or gap                                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Choice and reason                            | Chose high school and college students who want simple outfits. Chose the modernist layout because simplicity suits confidence without feeling flashy. Approved the Class Staple brief and staple logo. | AI proposed the name, Everyperson character, voice, two design previews, and logo.                                                                     | Audience hypotheses and chosen direction in SPEC.md.                                                            |
| Prediction or visitor benefit                | Students could picture navy or black trousers with the tee and feel confident. Preferred the optional preview so students can see whether they like the pairing. Approved keeping the free styling tip. | AI proposed both persuasion applications and explained their mechanisms.                                                                               | Predictions have not been tested with customers.                                                                |
| Interpretation of one actual test            | Reported the missing-size error, then said the bag would stay empty and prevent purchase.                                                                                                               | AI clarified that an empty bag is expected and the check catches adding a shirt without a size. AI also clarified that this demo has no purchase flow. | Interpretation required correction; an independent explanation has not yet been demonstrated.                   |
| Browser observation and keep/revise decision | Liked the simplicity, clear description, size choice, and clean border. Reported navigating, selecting, and adding with the keyboard. At narrow width, reported nothing cut off or difficult to use.    | AI prompted each browser check separately.                                                                                                             | Visible focus was not specifically described. The later keep decision and merged PR #2 are recorded in SPEC.md. |

## AI work and evidence links

AI cloned and installed the starter, created the issue and feature branch, researched the visual references, and implemented the previews, logo, storefront, live guide, outfit selector, and regression test. Formatting, lint, and seven server tests pass. Automated Chromium launch is blocked locally. AI checked the missing-size behavior, pairing reminder, and desktop/mobile renders in the available browser.

See [SPEC.md](SPEC.md) and [issue #1](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/1) for decisions and check details. These were pending at the initial checkpoint; the later full checks passed and PR #2 was merged, as recorded in SPEC.md.

**Historical next step, now completed:** GitHub checks passed and PR #2 was merged with learner approval. Current course-review evidence follows below.

## Documentary connection — December 9, 2026

**Review status:** Rajveer explicitly confirmed the summary is accurate before publication.

After the quantity example, Rajveer explained that keeping the displayed total matched to quantity lets shoppers know the amount and prevents confusion: one demo shirt is $28 and two are $56. AI supplied the state example and the reusable portfolio component connection. The documentary learning step used the instructor-accepted alternative. See [the plan explanation](docs/plan.md#react-documentary-and-one-site-example).

## Saved-order deletion retry

**Review status:** The learner explicitly approved this summary before publication.

Jishnu tested both versions. Canceling deletion kept the order. Confirming deletion removed it after reload, while other orders kept their original references and totals. The learner relayed the results; the assistant did not observe the session. Codex implemented deletion and automated checks. See [the Improve record](docs/tshirt-improve.md#saved-order-deletion-and-retry), [issue #14](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/14) and [PR #15](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/15).

## Research peer discussion

**Review status:** The learner approved this summary before publication.

Jishnu identified my audience as high school and college students who want a simple shirt that matches their outfits. He opened ASKET and said its garment measurements show why my demo-size disclaimer is important. He suggested checking whether shoppers can see the disclaimer clearly. The later visibility check is recorded below. The learner reported the feedback; the assistant did not observe the discussion. At that checkpoint the required Research issues were outstanding. The T-shirt issue count is now met and four fixes are published; personal retries remain pending. See the current [Research feedback record](docs/tshirt-research.md#peer-review-and-submission-gaps).

## Disclaimer visibility check

**Review status:** The learner approved this summary before publication.

I asked a classmate who had not been told about the note what the page said about fit. He reported noticing the disclaimer and understanding that the demo provides no real garment measurements. He found it visible enough. This is one classmate’s feedback, not proof that every shopper will notice it. The learner relayed this observation; the assistant did not observe the session. The specific checkout version was not recorded.

## T-shirt Plan story review

**Review status:** The learner explicitly approved the feedback summary before publication.

Jishnu explained the shopper’s need for size, quantity and total information. His initial test checked saved status before placing the order. After the assistant clarified the sequence, the learner confirmed that the corrected test worked, including finding the same reference and total after reload. This was an assisted correction, not evidence of a new uncoached test. See [the Plan](docs/tshirt-plan.md#classmate-story-review-and-plan-revision) and [issue #20](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/20).

## Portfolio Plan story review

**Review status:** The learner explicitly approved this summary before publication.

Jishnu explained that a hiring manager needs to distinguish my individual contribution from the team’s work and open evidence on a phone. He proposed navigating to the group project, checking contribution labels, opening evidence, and checking readability and links. This supports keeping the story and clarifying its test sequence. It is a proposed test, not a new completed phone test. See [the Plan](docs/plan.md#classmate-feedback-and-revision) and [issue #3](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/3).
