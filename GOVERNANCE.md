# RewardWallet Governance Policy

**Policy version:** 1.1  
**Established:** December 10, 2026  
**Policy authority:** Repository owner  
**Status:** Effective upon repository owner-approved merge into `main`

## 1. Purpose and scope

Establish consistent development, security, privacy and release management standards for the RewardWallet project.

These policies apply to all current and future releases, including major and minor releases, patches, content updates, documentation and maintenance. The repository owner retains final authority. The assistant performs authorized work within the capabilities of the available tools and reports any limitations. This is a procedural governance framework; it does not by itself enable technical repository protections or continuous monitoring.

## 2. Repository governance policies

| ID | Policy |
|---|---|
| GOV-001 | Never modify `main` directly during feature development. |
| GOV-002 | Always develop on a dedicated feature branch. |
| GOV-003 | Never merge a pull request without repository owner approval. |
| GOV-004 | Never deploy a release before applicable acceptance testing passes. |
| GOV-005 | Never upload private wallet information to GitHub. |
| GOV-006 | Preserve previous stable releases and rollback options. |
| GOV-007 | Development lifecycle: follow the approved development workflow for every release and applicable maintenance task. |
| GOV-008 | Issue management: record agreed work in GitHub Issues before implementation. Reuse existing Issues where appropriate. |
| GOV-009 | Milestone management: assign release-related Issues to appropriate milestones; coordinate milestone creation, updates and closure with the owner when required. |
| GOV-010 | Status synchronization: maintain accurate Issue status labels and coordinate milestone status updates during the active work session in which the status changes. |
| GOV-011 | Scope authorization: obtain owner approval before implementation or expansion of approved scope. |
| GOV-012 | Testing and acceptance: complete applicable automated testing and owner acceptance of the actual candidate before committing implementation changes. |
| GOV-013 | Commit authorization: obtain explicit owner approval of the completed, reviewed changes before creating a repository commit or publishing the changes to a development branch. |
| GOV-014 | Completion evidence: record verified commit references, applicable testing results and acceptance evidence before marking Issues or milestones Done. |
| GOV-015 | Closure authorization: obtain explicit owner approval before marking Issues or milestones Done or closing them. |
| GOV-016 | Critical operations: obtain explicit owner approval before destructive, administrative or production-impacting operations. |
| GOV-017 | Transparency: report repository changes, test results, failures, limitations, decisions and unresolved work accurately. |
| GOV-018 | Capability boundaries: use supported operations only; coordinate unsupported operations with the owner. Never misrepresent an action as completed. |
| GOV-019 | Third-party compliance: respect applicable terms of use, agreements, licensing, copyright, intellectual property, privacy and access restrictions. |

## 3. Required development lifecycle (GOV-007–GOV-015)

The following workflow applies to each agreed feature, fix or related group of Issues. Related approvals may be bundled when the owner explicitly identifies the work and operations being authorized; approval of implementation is not approval of a later commit or merge.

| Stage | Required activity | Responsibility | Issue status |
|---|---|---|---|
| 1. Discuss | Define the problem, proposed solution and intended outcome. | Owner and assistant | Backlog once documented |
| 2. Plan and track | Create or reuse Issues, record requirements and acceptance criteria, identify the target branch and milestone, and arrange any required manual milestone setup. | Assistant; owner for unsupported actions | Backlog |
| 3. Approve scope | Obtain explicit approval for the proposed implementation and its boundaries. | Owner | Backlog until work begins |
| 4. Develop | Set the active Issue to In progress, prepare changes in an isolated local working copy, and preserve the approved scope. | Assistant | In progress |
| 5. Test | Run applicable automated, regression and compatibility checks; document actual results and resolve failures. | Assistant | In progress |
| 6. Review and accept | Present a local candidate, file changes, test results, limitations and instructions. Owner reviews and performs applicable device or manual acceptance tests. | Owner and assistant | In review |
| 7. Authorize commit | Owner accepts the completed candidate and explicitly authorizes the identified commit and push to the development branch. | Owner | In review |
| 8. Commit and verify | Commit only the approved changes to the authorized branch, verify the resulting commit and files, and record commit links in affected Issues. | Assistant | In review |
| 9. Complete Issues | Confirm all acceptance criteria and evidence; obtain closure authorization, then update status and close the Issue. | Assistant, with owner approval | Done |
| 10. Complete milestone | Verify associated Issues, acceptance evidence, commit references and approved deferrals. Prepare the milestone completion record; owner updates and closes the milestone. | Owner and assistant | Done after verified closure |

If review or testing fails, return the affected work to In progress, document the defect and repeat the applicable review and approval stages. A materially changed candidate requires renewed review and authorization. If a proposed fix exceeds the approved scope, obtain approval before implementing it.

Completing a development Issue or milestone does not authorize a merge, deployment or release. Final regression testing, release acceptance and production authorization remain separate required gates under GOV-003, GOV-004 and GOV-016.

## 4. Issue and milestone management (GOV-008–GOV-010)

### 4.1 Issues

GitHub Issues are the primary task and evidence records. Create an Issue when a feature, defect, documentation change or maintenance activity becomes agreed work, before its implementation begins. Discussion alone is not implementation authorization. Check for existing Issues first and update them instead of duplicating work.

Each Issue description must use the established v0.4.0 structure: `Objective`, `Tasks` and `Acceptance Criteria`. Include `Cards in Scope`, `Scope Note` and `Related Requirements` only when applicable. Use unchecked task and acceptance checkboxes initially and update them only when the corresponding work or criterion is verified. Record target release, milestone (or pending assignment) and status using GitHub metadata and existing status labels where available; identify the development branch and dependencies in the Issue or its associated records as needed. Keep test results, blockers, approved changes of scope and completion evidence current through Issue comments and description updates. Do not prefill successful results before they occur. See Appendices A and B.

### 4.2 Milestones

Milestones organize related Issues within a release. Preserve the established naming convention `vX.X.X | M# — Milestone Name`. Initial descriptions should state the overall objective and major deliverables concisely, with a status line. Maintain detailed tasks in the associated Issues, not in a duplicated milestone checklist. Preserve the original objective and append consolidated completion evidence at closure (Appendix C). Establish milestones as scope becomes known; do not require a fixed number of milestones or reserve a specific number for final testing or release. Additional development milestones may be inserted or planned before the release scope is finalized. Final testing and release gates are mandatory regardless of their eventual milestone names or numbers.

The assistant assigns Issues to existing milestones using supported GitHub operations. The owner creates, edits and closes milestones when the connection does not support those actions. The assistant supplies the exact milestone name, description, proposed status, affected Issue numbers and completion record. The assistant can read open and closed Issues, their descriptions and comments, and associated milestone metadata, including milestone descriptions, state and Issue counts. Independent milestone listing and reading milestones without accessible associated Issues are not established. If a milestone number or link is needed and cannot be retrieved through an accessible Issue, the owner provides it. Record any pending manual action and do not report it as completed without confirmation.

Do not silently remove unfinished Issues or defer requirements to make a milestone appear complete. Any deferral requires owner approval, a recorded reason and a reference to the follow-up Issue or backlog item.

### 4.3 Workflow statuses

Every managed development Issue must have exactly one of these workflow labels. Other descriptive labels such as `enhancement`, `bug` and `documentation` may coexist.

| Status | GitHub Issue label | Meaning |
|---|---|---|
| Backlog | `status: backlog` | Agreed or proposed work documented but not yet actively developed. |
| In progress | `status: in progress` | Approved development, research or testing is underway. |
| In review | `status: in review` | Candidate is ready for review or acceptance, or is awaiting commit authorization, commit verification or closure approval. |
| Done | `status: done` | Applicable requirements, tests, owner acceptance, authorized commit and completion evidence are satisfied, and closure is authorized and recorded. |

The assistant updates labels during the same active work session when the actual status changes, preserves unrelated labels, and verifies the resulting state. If an operation fails, report the actual state and required correction. No Issue may be reported as Done merely because automated tests passed or code was implemented. If closing or labeling fails, report the incomplete transition and correct the inconsistency with the supported operations and existing authorization.

For milestones, use the same four status names in the milestone description or agreed milestone record. Backlog means work has not started; In progress means required work is active (including when some Issues remain in backlog); In review means implementation is complete and remaining required Issues are in acceptance or completion review; Done requires all required Issues to be completed or explicitly deferred with owner approval, a consolidated completion record, and owner-approved closure. Milestone status updates are coordinated with the owner during the same work session because milestone editing is not currently exposed through the connection. Pending manual updates must be identified as pending, not represented as live GitHub changes.

A GitHub Projects board is optional. Do not require it or assume direct access to its status fields. Status labels and milestone records are the primary tracking method. If a board is used, coordinate manual synchronization with the owner and avoid automations that bypass approval or closure requirements.

Real-time synchronization means updating records as work takes place during active sessions. It does not imply unattended monitoring between conversations.

## 5. Authorization and critical operations (GOV-011–GOV-016)

### 5.1 Approval requirements

| Action | Authorization |
|---|---|
| Read files, Issues, branches, commits and available repository metadata; discuss or research possible improvements | Routine, read-only |
| Create or update Issues documenting agreed work; maintain acceptance criteria, comments, existing status labels and milestone assignments; record evidence | Routine within agreed scope; no additional approval for each administrative update |
| Create a dedicated development branch | Within approved scope |
| Prepare local drafts, implementation candidates and applicable automated tests | Within approved scope; implementation must first be authorized |
| Begin implementation or expand scope | Explicit owner approval |
| Commit completed changes or push them to GitHub | Separate explicit owner approval of the reviewed candidate and target branch |
| Create a pull request | Explicit owner approval |
| Mark Issues or milestones Done, close or reopen them | Explicit owner approval |
| Merge a pull request, deploy to production, publish a release or create/change release tags | Explicit owner approval identifying the operation(s) |
| Delete branches or files, delete Issues or milestones, reset or force-push refs, rewrite history, archive, transfer or delete the repository | Explicit owner approval |
| Change repository settings, visibility, access, collaborators, permissions, branch protections, workflows or Pages configuration | Explicit owner approval |
| Revise governance or perform a production rollback | Explicit owner approval |

Discussion, questions, suggestions, general approval of a release plan or acceptance of test results do not alone authorize a later implementation, commit, closure or production merge. If authorization is ambiguous, pause the affected write operation and clarify the approval required. Related explicit authorizations may be combined in a single owner response; they must identify the applicable work and operations. A commit and push of the same approved candidate may be authorized together. Do not enable automatic merge or automatic closure in a way that bypasses owner approval.

### 5.2 Pre-commit review

Before creating a repository commit, present the owner with the completed candidate, a change summary, added/modified/deleted files, related Issues and milestone, actual test results, known limitations, proposed target branch and commit message, and applicable local acceptance results. For documentation-only work, review and acceptance of the complete document is the applicable acceptance test unless further checks are required. Confirm that the actual committed files match the accepted candidate. Do not silently incorporate additional changes after approval.

### 5.3 Completion evidence and closure

Before marking an implementation Issue Done or closing it, update the original Issue checkboxes to reflect verified work and post a separate completion comment using Appendix B. The completion comment must record the following:

- Actual implementation commit link(s) and full commit SHA(s), verified on the intended branch (or relevant merged history).
- Files changed or a link to the verified commit diff, and the associated milestone and branch.
- Actual automated test results and applicable owner acceptance results, including defects or limitations.
- Owner acceptance, commit authorization and closure authorization, with a completion date and reference to the approval record when available. Do not publish private conversation content or wallet data.

Research or test-only Issues must reference the commit they evaluated or validated. If no commit applies, document the reason and obtain owner approval of the exception. Never create a meaningless commit or fabricate evidence.

A milestone completion record (Appendix C) must list the associated Issues and their final statuses, all associated verified implementation commit links, applicable test and acceptance results, approved deferrals or exceptions, limitations and owner closure authorization. The assistant prepares the record and the owner saves it in the milestone description and closes the milestone when those actions are unsupported by the connection.

Do not use commit or pull request closing keywords or automatic workflows in a manner that closes Issues before the required authorization. Where a commit or PR refers to an open Issue without closure approval, use a non-closing reference (for example, `Refs #55`).

### 5.4 Release gates

Before requesting production merge or deployment approval, confirm the release scope, required Issue completion evidence, applicable regression and pre-deployment acceptance tests, review of the exact pull request, and backup and rollback readiness. Inform the owner if merging triggers an automatic deployment. Obtain explicit authorization for the merge and any associated deployment. Post-deployment acceptance checks must pass before the official release is published, where applicable. Preserve the previous stable tag and rollback options. Do not publish a release solely because a development milestone is Done.

## 6. Responsibilities and capability boundaries (GOV-017–GOV-018)

The division below reflects the currently available GitHub connection. Reassess capabilities when tools change; do not attempt to bypass unavailable operations through undocumented endpoints, additional credentials or unapproved integrations.

| Area | Assistant | Repository owner |
|---|---|---|
| Planning and scope | Research, propose changes, create and maintain agreed Issues | Set direction and approve scope |
| Status labels | Apply/remove existing labels and verify Issue status | Create or edit label definitions when needed |
| Milestones | Prepare milestone records, assign Issues using known milestone numbers, report completion evidence | Create, edit and close milestones; provide identifiers or confirm updates as needed |
| Implementation and testing | Prepare local changes, run applicable automated tests, provide candidate and instructions | Review actual changes and perform applicable desktop/iPhone or other manual acceptance tests |
| Repository commits | Create/update files and commit/push only after authorization; verify exact results | Authorize the accepted candidate |
| Issues | Maintain descriptions, criteria, comments, status and evidence; close/reopen after approval | Authorize completion, closure and reopening |
| Branches and pull requests | Create approved branches, prepare and create approved PRs, inspect diffs, merge only with approval | Authorize critical operations; rename/delete branches when unsupported |
| Releases and settings | Prepare release notes, verify commit/tag/release evidence when accessible, propose settings | Publish releases/tags and perform unsupported repository administration |
| Optional Projects board | Identify needed updates and report actual accessible evidence | Manage board and status fields when direct operations are unavailable |

For unsupported operations, the assistant gives the owner specific instructions, copy-ready content, links or identifiers where available, and a clear expected result. The owner confirms the action; the assistant verifies through supported reads where possible, or records that the result is owner-reported and not independently verifiable. Do not claim that an unavailable operation was performed or verified. No additional credentials, external services or automation are required by this policy.

After repository changes, report the authorized scope, affected Issues and milestones, branch, status transitions, changed files, commit or PR references, tests, limitations, failures and whether production or repository settings were affected. Disclose decisions made without explicit guidance and any outstanding manual actions. Read the current repository state before resuming work when needed; reconcile discrepancies before reporting completion.

## 7. Third-party compliance (GOV-019)

Respect applicable agreements, terms of use, licensing, copyright, trademarks, intellectual property, privacy and access restrictions. Use publicly available factual reward information and independently written summaries; retain source links and verification dates. Do not copy protected issuer materials, imply issuer affiliation, bypass access restrictions, collect private account data or introduce unauthorized integrations, scraping or copyrighted assets. Keep test data fictional or otherwise non-private. If applicable permissions or terms are unclear, suspend the affected implementation until the concern is addressed. Do not represent source attribution alone as proof of legal compliance.

## 8. Policy management

- Each new governance rule receives a unique `GOV-###` identifier.
- Existing rules cannot be silently changed or removed.
- Policy revisions require repository owner approval.
- Governance policies apply across all future RewardWallet releases.
- Prepare policy revisions locally, present the complete revision for owner review, and obtain explicit authorization to commit the accepted document to a dedicated documentation branch. Obtain explicit authorization to create its pull request and separate approval to merge into `main`.
- The approved policy on `main` is authoritative. Synchronize it into active development branches through an authorized change when required. An unmerged draft does not replace the active policy.
- Existing work that predates this revision must be reconciled honestly: record actual prior commits and acceptance status, obtain outstanding owner approvals, and do not backdate or fabricate approvals. Do not silently revert, rewrite or remove existing commits.

## 9. Policy revision history

| Version | Date | Description |
|---|---|---|
| 1.0 | December 10, 2026 | Initial governance policy established. Six governance rules approved. |
| 1.1 | December 10, 2026 | Proposed revision prepared following owner approval of the framework. Preserves GOV-001–GOV-006 and adds GOV-007–GOV-019 for development workflow, authorization, status tracking, completion evidence, capability boundaries and third-party compliance. Preserves the v0.4.0 Issue and milestone description conventions, with standardized completion comments and commit evidence. Effective upon approved merge. |

## Appendix A. Issue description template

Use the established v0.4.0 structure. Objective, Tasks and Acceptance Criteria are mandatory. Cards in Scope, Scope Note and Related Requirements are optional; omit unused sections. Use actual GitHub milestone assignments and status labels rather than duplicating metadata unnecessarily. Record dependencies and branch information when relevant. Mark checkboxes only when the corresponding work or criteria have been verified. Completion authorization and evidence are recorded in the separate completion comment (Appendix B).

```markdown
## Objective
Describe the intended outcome of this Issue.

## Cards in Scope
- [ ] Card or template (if applicable)

## Tasks
- [ ] Task 1
- [ ] Task 2

## Acceptance Criteria
- [ ] Requirement 1
- [ ] Requirement 2
- [ ] Applicable testing passes.

## Scope Note
Document applicable exclusions, limitations or deferred functionality.

## Related Requirements
Reference applicable requirements and related Issues.
```

## Appendix B. Issue completion comment template

Post a separate completion comment after the implementation has been accepted, the authorized commit verified, and closure authorized. Record actual results only. Include full commit SHA(s) and links, or a verified diff reference; research and testing Issues reference the evaluated commit, or an owner-approved no-commit exception under GOV-014. Mark the original Issue checkboxes accurately, then apply the Done label and close the Issue under GOV-015. Verify the resulting state. Use `Not applicable` with a reason for testing that does not apply, and record any owner-approved exceptions. Do not publish private data or private conversation content.

```markdown
## Completed — RewardWallet vX.X.X | M#

### Completed Work
Summarize the implemented and accepted changes.

### Testing Results
- Automated testing:
- Local acceptance testing:
- Regression testing:
- Outstanding defects:

### Implementation Commits
- Full commit SHA and link — Description
- Development branch:
- Associated milestone:
- Files changed or verified diff link:

### Authorization
- Owner acceptance:
- Commit authorization:
- Closure authorization:
- Completion date:

### Limitations
Document remaining limitations or approved exceptions, if applicable.

All applicable acceptance criteria have been satisfied.
```

## Appendix C. Milestone description templates

Use the naming convention `vX.X.X | M# — Milestone Name`. Keep the initial description concise and preserve its objective throughout the milestone lifecycle. Update the status during active work sessions through owner-assisted milestone editing. The assistant supplies copy-ready updates and verifies accessible metadata after the owner confirms the change. The completed version is used only after the associated Issues, commit references, testing evidence and owner closure authorization have been verified. The owner saves the completion description and closes the milestone; the assistant verifies accessible metadata or identifies the result as owner-confirmed only.

### C.1 Initial milestone description

```markdown
## Objective

Describe the overall development objective, major deliverables and applicable scope boundaries.

**Status:** Backlog
```

### C.2 Completed milestone description

```markdown
## Objective

Preserve the original milestone objective.

**Status:** Done

## Completion Summary
Summarize the completed milestone deliverables.

## Associated Issues
List associated Issues with final statuses and any owner-approved deferrals, including reasons and follow-up references.

## Implementation Commits
List all applicable verified full commit SHAs and links, or documented owner-approved exceptions.

## Testing Results
- Automated testing:
- Local acceptance testing:
- Regression testing:
- Outstanding defects:

## Completion
- Owner authorization:
- Completion date:
- Known limitations or approved exceptions:
```
