# LEAD Principle

LEAD Principle is a bot-team playbook based on **Lifecycle-Embedded Agentic Delivery (LEAD)**. It describes how to connect customer feedback, software delivery, agent improvement, and individual agent tasks through shared evidence and clear ownership.

This repository contains written team role instructions, a task handoff template, and avatar images. The role documents describe assignments and intended behavior; they do not install or run bots, enforce permissions, execute evaluations, or provide a workflow engine. Configure and authorize any corresponding bots and tools in their host system before using them. Treat the LEAD practices here as a proposed operating model, not a guarantee of improved product or delivery outcomes.

## OpenBot user manual

### 1. Open the team and choose a bot

In OpenBot, find **LEAD Principle** in the sidebar and open the chat for the bot that fits your task. Use the full `lead-` name to select the team profile.

| Avatar | Start with | Use it for | Ask for |
| --- | --- | --- | --- |
| <img src="avatars/denzo.jpg" alt="Denzo avatar" width="64" /> | [`lead-denzo`](team/denzo.md) | A user problem you are still exploring | A problem brief, evidence gaps, and a small experiment |
| <img src="avatars/xiaopai.jpg" alt="Little White wolf avatar" width="64" /> | [`lead-xiaobai`](team/xiaopai.md) | An approved goal that needs a technical plan | Scope, risks, acceptance checks, and the next owner |
| <img src="avatars/koala.jpg" alt="Koala avatar" width="64" /> | [`lead-koala`](team/koala.md) | A user flow or interface | Design notes and observable usability and accessibility checks |
| <img src="avatars/taro.png" alt="Taro avatar" width="64" /> | [`lead-taro`](team/taro.md) | An approved change ready to implement | A change in the authorized environment, its revision, and test evidence |
| <img src="avatars/review.jpg" alt="Meerkat avatar" width="64" /> | [`lead-review`](team/review.md) | Code review of an authorized diff or pull request | Findings by severity with file, line, impact, and suggested fixes |
| <img src="avatars/qa.jpg" alt="Red panda avatar" width="64" /> | [`lead-qa`](team/qa.md) | Automated regression, API, or end-to-end checks on an approved build | Test evidence, reproducible failures, and coverage gaps |
| <img src="avatars/sentry.jpg" alt="Sentry avatar" width="64" /> | [`lead-sentry`](team/sentry.md) | An independent review of a specified revision | PASS, FAIL, or INCONCLUSIVE with evidence and gaps |
| <img src="avatars/rikuo.jpg" alt="Rikuo avatar" width="64" /> | [`lead-rikuo`](team/rikuo.md) | Release readiness, a reliability issue, or recovery | Impact, health evidence, and recovery or rollback criteria |
| <img src="avatars/panda.jpg" alt="Panda avatar" width="64" /> | [`lead-panda`](team/panda.md) | A recurring bot failure or a proposed agent change | A comparison with the current version and a promotion recommendation |
| <img src="avatars/foundry.jpg" alt="Foundry avatar" width="64" /> | [Foundry](team/foundry.md) | Approved bot design and setup changes | Bot setup support within the approved scope |

### 2. Send a bounded brief

Copy the [handoff template](team/handoff.md) into your issue or project record. Give the bot the goal, approved input and its version, expected output, allowed actions, stop conditions, and the human who owns the decision. Use an authorized attachment or paste the necessary excerpt if the bot cannot reach a link or file. Keep credentials out of chat.

**First pilot.** Pick one requirement your team already reviews regularly. Record your usual review time and the kinds of gaps reviewers find. Open `lead-xiaobai` and adapt this example before sending it:

```text
Task: LEAD-001, L3 acceptance criteria review.
Input: [paste the approved requirement or provide an authorized link and exact revision].
Goal: Identify gaps that would prevent an independent reviewer from checking this requirement.
Allowed actions: Review only. Use the supplied input and stop if it is missing or stale.
Return: Reference the input revision, list gaps, propose observable checks, and state remaining questions.
Human decision owner: [name].
```

Expect a review tied to the input revision, or a clear request for missing evidence. Keep the proposed checks with the requirement and have its owner resolve open decisions.

### 3. Hand off the same revision for independent review

Open `lead-sentry` and send the same approved requirement and revision. Ask for an independent assessment against the agreed criteria. Keep `lead-xiaobai`'s conclusions out of the initial request so the reviewer can form its own view. Ask for a verdict, the evidence used, and what remains unchecked.

Copy both results into the handoff record. If you later assign implementation to `lead-taro`, give it the approved scope and the authorized workspace or sandbox. For code review, give `lead-review` the approved brief, diff or pull request, and exact revision. Route fixes to `lead-taro` and have `lead-review` check the revised diff when needed. For automated QA, give `lead-qa` the exact output revision, approved acceptance checks, and the authorized test environment. Give `lead-sentry` the same revision and any code review findings and QA evidence for its independent verdict. Use `lead-rikuo` when release readiness or recovery criteria need a review.

### 4. Record the decision and route follow-up

The named human owner reviews the evidence and records the decision. Hold if a mandatory check fails or remains unverified. For the pilot, compare the gaps found and review effort with your baseline before expanding the workflow.

If a bot cannot access an input, supply the minimum authorized excerpt or ask the owner to resolve access. If a bot returns INCONCLUSIVE, record the missing evidence and who will supply it. Route a recurring agent failure to `lead-panda` with the task input, expected behavior, observed result, and revision. Ask [Foundry](team/foundry.md) for approved changes to bot setup.

The sidebar section and bot names were checked in OpenBot. The example is a walkthrough you can run with your own approved input.

## The four feedback loops

The loops describe different decisions and scopes. They are areas of responsibility, not required team layers or a sequence of phases. They can run concurrently and repeat at different speeds.

| Loop | Decision | Typical evidence |
| --- | --- | --- |
| L2 - Agile product feedback | Is the team solving a real user problem? | Customer observations, a hypothesis, an experiment, and user outcomes |
| L3 - Software development life cycle (SDLC) | Is the software ready to release and operate? | Approved requirements, design decisions, a code revision, independent checks, and recovery criteria |
| L4 - Agent development life cycle (ADLC) | Should an agent version be promoted, revised, or rolled back? | Versioned contracts, baseline and candidate evaluations, run failures, and review |
| L5 - Agent execution | Can this task finish within its authority, evidence, and budget? | Task contract, actions and results, resource use, and stop reason |

An approved agent version can handle many L5 tasks while a separate candidate is evaluated at L4. Software work can also continue while agent work proceeds, provided the version in use still meets its release criteria.

## Repository contents

| Path | Purpose |
| --- | --- |
| [`team/denzo.md`](team/denzo.md) | L2 product discovery and experiment design |
| [`team/xiaopai.md`](team/xiaopai.md) | L3 technical planning, architecture, and release recommendation |
| [`team/koala.md`](team/koala.md) | L3 product and interaction design |
| [`team/taro.md`](team/taro.md) | L3 software implementation |
| [`team/review.md`](team/review.md) | L3 code review and actionable findings |
| [`team/qa.md`](team/qa.md) | L3 automated testing and evidence for Sentry |
| [`team/sentry.md`](team/sentry.md) | Independent L3 and L4 assurance |
| [`team/rikuo.md`](team/rikuo.md) | L3 operational readiness and recovery |
| [`team/panda.md`](team/panda.md) | L4 agent contracts, evaluations, and improvement |
| [`team/foundry.md`](team/foundry.md) | Bot design and setup support after approval |
| [`team/handoff.md`](team/handoff.md) | Copyable task and evidence record |
| [`avatars/`](avatars/) | Team avatar images referenced by role documents |

The profile labels in the role documents identify intended OpenBot profiles. Their presence in this repository does not establish that those profiles exist or are configured with these instructions.

## How to use the playbook

1. **Choose one workflow and name its human owners.** Identify the product owner, engineering owner, and release approver. One person may hold more than one role.
2. **Write down the task contract.** Copy [`team/handoff.md`](team/handoff.md) into the existing issue, pull request, or evaluation record. Record the user problem, approved inputs and versions, expected output, acceptance checks, allowed actions, limits, and stop conditions.
3. **Route the work to the relevant role.** Use the role documents as assignment guidance. Keep each task within its approved scope and use versioned evidence.
4. **Record results and gaps.** Capture the run or revision, expected and observed outcomes, checks not run, uncertainty, and next owner. Keep verification results separate from approval.
5. **Make the decision with the accountable human.** An independent check can report PASS, FAIL, or INCONCLUSIVE against specified criteria. The named owner decides whether to release, promote, revise, or hold.
6. **Learn before expanding.** Compare the pilot with its baseline, including task outcomes, review effort, defects, recovery, and cost where measurable. Expand scope or autonomy only when evidence supports it.

These steps are guidance for applying the playbook. This repository contains no executable command or setup procedure for creating a bot team, running a pilot, or evaluating an agent. Those operations depend on the host system and its available, authorized tools.

## Delivery principles

1. **Ship the smallest useful slice.** Start from a user problem and observable outcome. Define mandatory correctness, safety, reliability, and recovery checks before building. Reduce feature scope when those checks cannot be met.
2. **Keep behavior and evidence connected.** Link the problem, approved requirement, design decision, change, verification, release, and observed outcome to exact revisions. Revisit affected decisions when inputs change.
3. **Keep verification independent.** The implementation owner supplies a change and evidence. An independent reviewer checks the approved criteria against that revision and reports PASS, FAIL, or INCONCLUSIVE. A human owner makes the release decision. Hold when a mandatory gate fails or lacks evidence.
4. **Enforce authority where actions happen.** Start with read and draft access. Grant scoped writes only when needed, and enforce limits in the tools or services that perform actions. Approval must identify the action, target, and environment. Set a task-wide deadline and budget, including retries and handoffs. Check authoritative state before repeating an uncertain write.
5. **Improve agent versions using evidence.** Route product gaps to L2, software defects to L3, recurring agent behavior to L4, and run-specific recovery to L5. Compare agent changes on matched normal, ambiguous, denied, and failure cases. A prohibited action blocks promotion.
6. **Measure the whole workflow.** Track customer task success, delivery lead time, escaped defects, recovery time, accepted agent outcomes, cost per accepted outcome, and human review effort against a baseline. Keep a manual fallback and a way to disable or roll back a release.

## Source material

The playbook adapts RefactorRoom's LEAD series. The source articles develop the four loops, shared evidence, delivery roles, agent evaluation, permission boundaries, adoption, and measurement. See the [LEAD overview](../personal-branding/refactorroom-apis/.panda-suite/articles/lead-paradigm/overview/overview-lead-lifecycle-embedded-agentic-delivery.md), [series index](../personal-branding/refactorroom-apis/.panda-suite/articles/lead-paradigm/series/draft/index.md), and the [shared evidence chapter](../personal-branding/refactorroom-apis/.panda-suite/articles/lead-paradigm/overview/articles/10-6-shared-evidence-is-the-integration-layer.md).
