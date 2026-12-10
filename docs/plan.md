# Plan

Personal UX/UI portfolio plan for Rajveer Sharma. Prepared December 6, 2026.

**Current status:** Both portfolio layouts are published. I chose B after the peer comparison. My UX/UI target, Next.js choice, documentary explanation, résumé and PDF, GitHub and LinkedIn profiles are recorded. The Plan peer explanation, revision and confirmation are complete in issue #3. Build A/B and Improve are complete; separate Research issues remain outstanding.

## Project record and evidence

This personal plan lives in the existing Brand-Studio-Webpage project record. The course Plan Guide permits an existing T-shirt or portfolio record. The group research provides one project story.

| Item                                         | Link or current status                                                                                                                                                       |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing project record / T-shirt repository | [Brand-Studio-Webpage](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage)                                                                                             |
| T-shirt implementation evidence              | [Merged BRAND-001 PR #2](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/2)                                                                                    |
| T-shirt check evidence                       | [Passing full workflow](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/43898193908)                                                                   |
| Group repository and research                | [IS117-group-business](https://github.com/JishnuMukh/IS117-group-business), [research record](https://github.com/JishnuMukh/IS117-group-business/blob/main/docs/research.md) |
| Real GitHub profile                          | [rajveer-r-sharma](https://github.com/rajveer-r-sharma)                                                                                                                      |
| Real LinkedIn profile                        | [My LinkedIn profile](https://www.linkedin.com/in/rajveer-sharma-584683455/)                                                                                                 |
| Résumé                                       | [Reviewed project-based draft](https://rajveer-r-sharma.github.io/ux-portfolio/resume/)                                                                                      |
| Portfolio repository                         | [ux-portfolio](https://github.com/rajveer-r-sharma/ux-portfolio)                                                                                                             |
| Portfolio prototype/site                     | [Layout A](https://rajveer-r-sharma.github.io/ux-portfolio/) · [Layout B](https://rajveer-r-sharma.github.io/ux-portfolio/b/)                                                |
| Plan feedback                                | [Review request #3](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/3); explanation, revision and confirmation complete; issue closed                        |

Keep the career reflection private in Canvas. The public plan needs only the role, relevant research references and project decisions.

## Target role, reader and goal

- **Confirmed target:** entry-level UX/UI designer.
- **Proposed reader:** a design hiring manager deciding whether to invite an early-career applicant to an interview.
- **Goal:** let that reader understand a user problem, identify Rajveer's own contribution, inspect a decision and its evidence, and open the related work.
- **Desired impression, proposed:** clear, thoughtful and honest about evidence.
- **Career-research connection:** [Published career research](https://rajveer-r-sharma.github.io/ux-portfolio/research/) connects DoorDash’s testing/improvement duties and Figma’s flow/prototype duties to showing decisions and evidence in case studies. Full reflection and personal eligibility details stay private.

## Two ways a hiring manager can reach evidence

1. **LinkedIn route:** real LinkedIn profile or Featured project link → portfolio overview → group case study → Rajveer's contribution and research/issue links.
2. **GitHub route:** real GitHub profile and pinned project README → portfolio or Plan link → Class Staple case study → merged PR, code and check results.

Plan these links now. Add them to the real profiles only after the public portfolio exists and Rajveer approves the profile edits.

## Compare two layouts

Both layouts contain the same two project stories, résumé, real profiles and repositories.

|                 | A — Case studies first                                                    | B — Visual project gallery                                           |
| --------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Order           | Name/target role → two short case-study summaries → résumé/profile links  | Name/target role → two large project images → résumé/profile links   |
| Story entry     | User problem, own contribution, one decision, then evidence link          | Screenshot and project title first; details on a separate story page |
| Intended effect | Helps a design manager judge reasoning quickly                            | Helps a manager assess interface appearance quickly                  |
| Risk            | Too much writing can slow scanning                                        | Images may hide individual contribution and evidence                 |
| Phone layout    | One column, short sections, clear links                                   | One image card per row, compressed images, visible text labels       |
| Check           | Reader finds a personal contribution and opens evidence within 45 seconds | Same task, same content, same time target                            |

Text wireframes:

**A:** Name + UX/UI role → Class Staple problem / contribution / result → Tutoring research problem / contribution / next test → résumé + profiles.

**B:** Name + UX/UI role → Class Staple image + title beside tutoring image + title → choose a project → story and evidence → résumé + profiles.

**Initial recommendation before the peer comparison:** A. Use warm white, dark navy, a readable sans-serif, a clear heading hierarchy and generous spacing. Let screenshots illustrate specific decisions. A short contribution statement beside each project makes the intended UX/UI evidence easier to find.

**Initial planning choice:** A — case studies first. **Current choice after comparison:** B — visual gallery, because showing more information together is more appealing. See the [completed comparison](https://rajveer-r-sharma.github.io/ux-portfolio/build-ab/). Rajveer chose it because it immediately addresses the issue and feels more urgent than B. Lead each story with its user problem, then show the contribution and evidence so the reader can quickly understand the purpose. Both published layouts include the overview and both case studies. Their previews are illustrations, not screenshots. Save project filtering and animation for later.

## Compare implementation tools

The existing project record can stay in Markdown. Compare tools for the later portfolio separately.

| Tool                          | Why it could fit                                                                                              | Tradeoff                                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Next.js with a static export  | React components can repeat project cards and evidence sections. Static output can be served by GitHub Pages. | Requires Node/build setup and attention to repository base paths; server-dependent features do not belong in a static export. |
| SvelteKit with adapter-static | Components and prerendered pages can also produce a static portfolio.                                         | Introduces Svelte syntax alongside the course's React learning.                                                               |

**Chosen tool:** Next.js static export. Rajveer approved this recommendation. The proposed rationale is that reusable project sections connect the portfolio to the React component idea from the assignment. Use ordinary links and CSS for the first version. No additional component or form library is needed for the planned scope.

**Claim checked against official documentation, December 6, 2026:** Next.js supports static export through `output: 'export'`; the generated files can be hosted by a static host. SvelteKit provides `adapter-static` for static generation. Before deployment, verify repository base-path handling and open every route directly after reload.

Sources: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports), [SvelteKit static generation](https://svelte.dev/docs/kit/adapter-static). Framework choice is approved.

## Five user stories and checks

These are planned acceptance checks, not completed tests.

| Story                                                                                                                                                   | Check                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| As a design hiring manager, I want to understand the target role and see relevant projects so I can decide what to read.                                | At desktop and 375px width, a classmate identifies “UX/UI designer” and both projects within 15 seconds, without coaching.                                                                                                                                                                                        |
| As a hiring manager, I want to find Rajveer's group contribution and open its evidence on my phone so I can distinguish individual work from team work. | On a phone, navigate from the overview to the group story, distinguish my contribution from the team’s work, and open the linked research or contribution evidence. Check readable text, no cut-off content and working links. The proposed 45-second target remains unmeasured; see the explicit sequence below. |
| As a design reviewer, I want to compare the T-shirt alternatives and see why one was chosen so I can assess design judgment.                            | Open both saved explorations, identify the selected modernist approach and its student-focused reason, then reach PR #2 and the code. All links work.                                                                                                                                                             |
| As a recruiter, I want a readable résumé and real professional profiles so I can check relevant experience.                                             | Open an HTML résumé and public-safe PDF, verify the GitHub and LinkedIn URLs against those provided by Rajveer, and confirm all three project repository links exist. Missing items keep this story incomplete.                                                                                                   |
| As a keyboard user, I want to reach every story and evidence link so I can use the portfolio without a mouse.                                           | Starting at the address bar, use Tab, Shift+Tab and Enter through navigation, project links and résumé. Focus stays visible, follows reading order and never gets trapped.                                                                                                                                        |

## Plan both project stories

### Class Staple

- **Problem:** students want simple school outfits that feel confident without being flashy.
- **Own contribution:** Rajveer chose the audience, explained the understated direction, selected the modernist preview and logo, and reported keyboard/mobile observations.
- **Evidence:** identical-offer modernist/postmodernist explorations, shared style guide, approved one-color logo, optional navy/black pairing, merged PR and passing checks.
- **Decision:** prefer a simple layout because it suits the intended student's confidence without flashiness.
- **Result and limits:** a working classroom demo with successful checks; no sales, conversion, customer-research or real checkout claims.
- **Credit:** implementation and checks were assisted by Codex. Describe personal decisions separately from generated code.

### Student tutoring booking

- **Problem:** a student needs to find a suitable time and price for one tutoring session.
- **Own contribution:** Rajveer reported a November 30 Wyzant homepage check, supported showing price/time information early, and explained the possible time-saving benefit.
- **Team contribution:** Jishnu gathered the draft research, checked the three sources and built both booking versions, shared booking logic and automated tests with AI assistance.
- **Evidence:** research record and actual contribution commits; link review issues with their real current status.
- **Decision:** browse-first, single-session focus. Price/time visibility and trust benefits remain hypotheses.
- **Current state and limits:** both booking demos are built. Rajveer completed the Varsity Tutors homepage check and reported keyboard, narrow-layout, reload and missing-time checks in both versions. [Group PR #6](https://github.com/JishnuMukh/IS117-group-business/pull/6) records those contributions. The later guided subject-rule review and demo-data notice check are recorded in merged group PR #8. This is not an independent review of the entire codebase. The group’s issue #2 retry and outside-reviewer attribution remain pending; no validated business outcome is claimed.

## React documentary and one site example

**Source checked December 6, 2026:** captions exported directly from the [assigned React documentary](https://www.youtube.com/watch?v=8pDqJVdNa44). Follow-up completed December 9, 2026 using the instructor-accepted alternative. Rajveer supplied the transcript and explained the shopper benefit after an example.

**Documentary connection:** at [9:06–9:43](https://www.youtube.com/watch?v=8pDqJVdNa44&t=546s), the speakers describe expressing the interface again when information changes while minimizing actual updates. At [11:03–11:26](https://www.youtube.com/watch?v=8pDqJVdNa44&t=663s), they explain how manually coordinating screen updates created complexity and bugs.

**Site explanation:** Selected size and quantity are changing information, or state. In a React implementation, updating quantity would trigger rendering the matching order summary. React does not automatically calculate prices or save orders after reload; the developer must implement those rules and storage. The current T-shirt store implements them in plain JavaScript.

**Rajveer's explanation, after an example:** “Keeping the displayed total matched to the selected quantity matters because shoppers need to know exactly how much they will pay. If they increase the quantity from one shirt to two, the total should automatically update from $28 to $56. This prevents confusion.” These are demo totals; no real payment is taken.

**Portfolio connection:** the Next.js portfolio reuses its Preview component with different project information in both layouts and the project articles. A component is a reusable page piece; this keeps the project previews consistent without duplicating their implementation.

**Technical reference:** [React's official state guide](https://react.dev/learn/state-a-components-memory). This is a documentation update, not a new implementation or browser test.

**Status:** explanation recorded; documentary learning step completed through the accepted alternative. Rajveer confirmed the explanation summary is accurate before publication.

## Keyboard, phone and privacy plan

- Run the keyboard story above and check visible focus on every interactive element.
- At 375px and on a real phone, read both stories, open the code links and view the résumé. Check text zoom, image scaling, readable tap targets and absence of horizontal overflow.
- Check heading order, descriptive links, text alternatives and contrast. Use browser accessibility tools and axe as supporting checks, then review manually.
- Recovery example: if a project demo is unavailable, its story still provides the repository and evidence links with a clear status.
- Keep the career reflection, school identifiers, home address, personal phone number, private schedules, credentials and private documents out of public files and Git history.
- Review the résumé before publishing. Remove private metadata and use only contact details Rajveer explicitly chooses to publish.
- First build collects no visitor form data and needs no tracking or browser storage. Before adding any analytics, review consent, collected fields, retention and third-party sharing.
- Use original project screenshots and permitted assets. Check screenshots for private tabs, names and messages before publishing.

## One measure and a tool

**Measure:** time for a hiring-manager stand-in to find Rajveer's group contribution and open its evidence on a phone.

**Tool:** a stopwatch and a small results table with anonymous participant labels, elapsed time, success/failure and where they got stuck. Proposed target is success within 45 seconds. Test the same task on both layout sketches. No analytics installation or measurement result is claimed.

## Discovery and sharing draft

Proposed title: “Rajveer Sharma | UX/UI Design Projects”.

Proposed description: “Explore Class Staple and student tutoring research, with design decisions, individual contributions and links to project evidence.”

Proposed LinkedIn post: “I’m putting together two UX/UI case studies: a simple T-shirt storefront and research for student tutoring booking. Each shows the user need, my contribution and what we checked. Explore the project evidence in my portfolio.” Add the real portfolio URL only when available.

Link-preview plan: title and description above, plus an original screenshot of a project with a short caption. The next action is to open a case study and inspect evidence. These are drafts awaiting review.

## Classmate feedback and revision

I reviewed and approved this first-person summary before publication: Jishnu explained that a hiring manager should be able to identify my individual contribution separately from the team’s work and open supporting evidence on a phone. He suggested navigating to the group project, checking the contribution labels, opening the evidence, and verifying readable content and working links. His explanation supports keeping the story and making that test sequence explicit.

Decision: keep story 2 and clarify its acceptance check. The revised sequence below turns his explanation into a repeatable check without adding features. This records a proposed test, not a new completed test or a measured 45-second result.

1. Open the portfolio on a phone and navigate to the group project.
2. Check that my contribution is clearly distinguished from the team’s work.
3. Open the linked evidence, such as the research record or contribution pull request.
4. Verify that the text is readable, nothing is cut off, and the links work.

[Feedback and revision tracking: issue #3](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/3). I confirmed that Jishnu reread the revised sequence and said it accurately describes his proposed test. The Plan wording retry is complete and issue #3 is closed. This is not a new completed phone test; the earlier Build/Improve task results are separate evidence.

## Before submission

- Both layouts are built with Next.js. The completed comparison and choice of B are recorded in [Build A/B](https://rajveer-r-sharma.github.io/ux-portfolio/build-ab/).
- Career research, the reviewed résumé and [downloadable PDF](https://rajveer-r-sharma.github.io/ux-portfolio/rajveer-sharma-resume.pdf), repository links and my [LinkedIn profile](https://www.linkedin.com/in/rajveer-sharma-584683455/) are available.
- Documentary learning explanation completed December 9; the learner reviewed and approved the summary.
- Classmate explanation, proposed test, revision and confirmation are recorded in issue #3.
- Check all URLs and publish the reviewed Plan in this existing record.
- Submit one direct link to Plan. Keep the private career reflection in Canvas.

## Sources and assistance

[Course Plan Guide](https://keithwilliams.org/is117-demo-days/process/project-plan/) checked December 6, 2026. The assignment pasted in this chat determines the submission requirements.

Codex prepared this draft from the supplied assignment, verified project records, official tool documentation and Rajveer's confirmed UX/UI target. The earlier “Create T-shirt research hub” chat was useful only for locating the old record; its abandoned setup was not reused as a new career decision. Unconfirmed suggestions and missing human evidence remain labeled.
