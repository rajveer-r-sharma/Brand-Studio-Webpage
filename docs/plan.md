# Plan

Personal UX/UI portfolio plan for Rajveer Sharma. Prepared December 6, 2026.

**Status:** Draft for learner and classmate review. Target role, record location, layout A and Next.js are confirmed. Documentary response, résumé, LinkedIn URL, portfolio repository and peer feedback remain pending. This is the Plan checkpoint; portfolio implementation has not started.

## Project record and evidence

This personal plan lives in the existing Brand-Studio-Webpage project record. The course Plan Guide permits an existing T-shirt or portfolio record. The group research provides one project story.

| Item                                         | Link or current status                                                                                                                                                       |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing project record / T-shirt repository | [Brand-Studio-Webpage](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage)                                                                                             |
| T-shirt implementation evidence              | [Merged BRAND-001 PR #2](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/pull/2)                                                                                    |
| T-shirt check evidence                       | [Passing full workflow](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/actions/runs/43898193908)                                                                   |
| Group repository and research                | [IS117-group-business](https://github.com/JishnuMukh/IS117-group-business), [research record](https://github.com/JishnuMukh/IS117-group-business/blob/main/docs/research.md) |
| Real GitHub profile                          | [rajveer-r-sharma](https://github.com/rajveer-r-sharma)                                                                                                                      |
| Real LinkedIn profile                        | Awaiting Rajveer's exact URL                                                                                                                                                 |
| Résumé                                       | Awaiting Rajveer's reviewed, public-safe résumé                                                                                                                              |
| Portfolio repository                         | Not created or identified yet; add its real URL before submission                                                                                                            |
| Portfolio prototype/site                     | Not built yet; optional at this checkpoint                                                                                                                                   |
| Plan feedback                                | [Review request #3](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/3); response pending                                                                     |

Keep the career reflection private in Canvas. The public plan needs only the role, relevant research references and project decisions.

## Target role, reader and goal

- **Confirmed target:** entry-level UX/UI designer.
- **Proposed reader:** a design hiring manager deciding whether to invite an early-career applicant to an interview.
- **Goal:** let that reader understand a user problem, identify Rajveer's own contribution, inspect a decision and its evidence, and open the related work.
- **Desired impression, proposed:** clear, thoughtful and honest about evidence.
- **Career-research connection:** a target role was confirmed in this chat, but a career research source or saved role comparison was not supplied. Add a public role source and one relevant skill from the earlier career research after Rajveer identifies it. Keep personal reflections in Canvas.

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

**Recommendation for review:** A. Use warm white, dark navy, a readable sans-serif, a clear heading hierarchy and generous spacing. Let screenshots illustrate specific decisions. A short contribution statement beside each project makes the intended UX/UI evidence easier to find.

**Final choice:** A — case studies first. Rajveer chose it because it immediately addresses the issue and feels more urgent than B. Lead each story with its user problem, then show the contribution and evidence so the reader can quickly understand the purpose. The first build will include the overview and both case studies. Save project filtering and animation for later.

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

| Story                                                                                                                                                   | Check                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| As a design hiring manager, I want to understand the target role and see relevant projects so I can decide what to read.                                | At desktop and 375px width, a classmate identifies “UX/UI designer” and both projects within 15 seconds, without coaching.                                                                                                                      |
| As a hiring manager, I want to find Rajveer's group contribution and open its evidence on my phone so I can distinguish individual work from team work. | From the overview, reach the group story, name Rajveer's Wyzant check and design reasoning, and open the research or linked commit within 45 seconds. Confirm the link is the group repository and text is readable without sideways scrolling. |
| As a design reviewer, I want to compare the T-shirt alternatives and see why one was chosen so I can assess design judgment.                            | Open both saved explorations, identify the selected modernist approach and its student-focused reason, then reach PR #2 and the code. All links work.                                                                                           |
| As a recruiter, I want a readable résumé and real professional profiles so I can check relevant experience.                                             | Open an HTML résumé and public-safe PDF, verify the GitHub and LinkedIn URLs against those provided by Rajveer, and confirm all three project repository links exist. Missing items keep this story incomplete.                                 |
| As a keyboard user, I want to reach every story and evidence link so I can use the portfolio without a mouse.                                           | Starting at the address bar, use Tab, Shift+Tab and Enter through navigation, project links and résumé. Focus stays visible, follows reading order and never gets trapped.                                                                      |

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
- **Team contribution:** Jishnu gathered the draft research and checked the three sources. Attribute shared work to the team.
- **Evidence:** research record and actual contribution commits; link review issues with their real current status.
- **Decision:** browse-first, single-session focus. Price/time visibility and trust benefits remain hypotheses.
- **Limits:** research-stage project. The personal Varsity Tutors review and feedback retries were still pending in the latest inspected record. Do not describe a working booking app or validated business result.

## React documentary and one site example

**Source checked December 6, 2026:** captions exported directly from the [assigned React documentary](https://www.youtube.com/watch?v=8pDqJVdNa44). Codex reviewed the relevant transcript passages, not the full audiovisual film. Rajveer's viewing and personal explanation remain pending.

**Documentary connection:** at [9:06–9:43](https://www.youtube.com/watch?v=8pDqJVdNa44&t=546s), the speakers describe expressing the interface again when information changes while minimizing actual updates. At [11:03–11:26](https://www.youtube.com/watch?v=8pDqJVdNa44&t=663s), they explain how manually coordinating screen updates created complexity and bugs.

**Draft explanation for Rajveer to review and revise:** React helps keep what a visitor sees matched to the current information. On the T-shirt site, the selected size and the items in the demo bag are changing information, or state. In a React version, choosing M would update the selected-size state. Pressing Add to demo bag would first check that a size is selected, then update the bag state so the item list and count show the new bag. React would handle updating the screen from that information. The size check is still a rule the developer must write; React does not automatically prevent invalid items.

The current T-shirt site uses plain JavaScript, not React. Its [shop code](../public/shop.js) reads the selected size, validates it and updates the bag display manually. This example explains how the same behavior could be represented in React; it does not propose rebuilding the storefront.

**Portfolio connection:** in the planned Next.js portfolio, a reusable ProjectCard component could show the title, contribution and evidence links for either project. Different project information would be passed into the same component. A later project filter could use state, but the first version only needs both cards visible.

**Technical check:** [React's official state guide](https://react.dev/learn/state-a-components-memory) explains that state remembers information between renders and updating it triggers a new render. This supports the explanation above. No new code or browser test was needed for this documentation change.

**Learner response still needed:** watch the documentary, review the draft and explain the idea in your own words before treating this requirement as complete.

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

A classmate must explain one story and how they would test it. Ask them to read story 2, describe what success looks like, and explain how they would measure the 45-second task. Record their actual words or a labeled paraphrase and identify any confusion.

| Evidence                                                           | Status                                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Reviewer name and issue URL                                        | [Issue #3](https://github.com/rajveer-r-sharma/Brand-Studio-Webpage/issues/3) opened; reviewer not yet named |
| Their explanation and proposed test                                | Pending                                                                                                      |
| Decision: fix, investigate, save for later or decline, with reason | Pending                                                                                                      |
| Revision commit/PR referencing the issue                           | Pending                                                                                                      |
| Retry request and reviewer outcome                                 | Pending                                                                                                      |

The assignment asks the team/student to contact Professor Williams while waiting on a reviewer. No contact is claimed. Leave the feedback issue open until the reviewer retries.

## Before submission

- Layout A and Next.js are chosen; review the remaining content before implementation.
- Supply the career-research reference, actual LinkedIn URL, public résumé and portfolio repository link.
- Watch the documentary and revise the transcript-based draft into a personal explanation.
- Obtain classmate feedback, revise the plan and record the retry.
- Check all URLs and publish the reviewed Plan in this existing record.
- Submit one direct link to Plan. Keep the private career reflection in Canvas.

## Sources and assistance

[Course Plan Guide](https://keithwilliams.org/is117-demo-days/process/project-plan/) checked December 6, 2026. The assignment pasted in this chat determines the submission requirements.

Codex prepared this draft from the supplied assignment, verified project records, official tool documentation and Rajveer's confirmed UX/UI target. The earlier “Create T-shirt research hub” chat was useful only for locating the old record; its abandoned setup was not reused as a new career decision. Unconfirmed suggestions and missing human evidence remain labeled.
