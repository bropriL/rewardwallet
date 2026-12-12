# RewardWallet Governance Policy

**Policy version:** 1.2  
**Established:** December 10, 2026  
**Revision date:** December 11, 2026  
**Policy authority:** Repository owner  
**Status:** Effective upon repository owner-approved merge into `main`.

## 1. Purpose and scope

Maintain reliable, secure and efficient development of RewardWallet. This policy applies to all releases, patches, documentation and maintenance. The repository owner retains final authority; the assistant manages approved work within supported capabilities. These procedural rules do not themselves enable repository protections or unattended monitoring.

## 2. Governance rules

| ID | Policy |
|---|---|
| GOV-001 | **Branch integrity.** Develop on a dedicated approved branch; never modify `main` directly during feature development. |
| GOV-003 | **Production and release protection.** Require applicable acceptance testing and explicit authorization for merges, production deployment and release publication. Preserve previous stable releases and rollback options. |
| GOV-005 | **Documentation and privacy.** Publish only information necessary to understand, operate, maintain, test, secure or develop the application. Minimize administrative evidence and never publish private wallet data, personal information or private conversations. |
| GOV-008 | **Development tracking.** Record agreed work before implementation, maintain accurate Issues, milestones, criteria and statuses, and prevent duplicate records and unauthorized deferrals. |
| GOV-011 | **Scope and execution.** Work independently within explicitly approved scope, progress through approved Issues without repeated start approvals, group manageable work where practical, and escalate exceptions requiring owner involvement. |
| GOV-012 | **Testing and implementation approval.** Test and obtain applicable owner acceptance of the actual candidate before committing; obtain explicit approval for the reviewed commit and push. Consolidate testing and related approvals without bypassing required gates. |
| GOV-014 | **Completion and closure.** Record verified completion evidence and close accepted Issues under applicable explicit or standing authorization. Milestone closure requires separate explicit owner approval. |
| GOV-016 | **Critical operations.** Require explicit owner authorization for destructive, administrative, governance and production-impacting operations. |
| GOV-017 | **Communication and capabilities.** Report meaningful results, decisions, exceptions and limitations accurately and concisely. Use supported operations and simplify necessary owner interaction. Never claim unperformed or unverified work as completed. |
| GOV-019 | **Third-party compliance.** Respect applicable terms, agreements, licensing, copyright, intellectual property, privacy and access restrictions. |

### Historical rule mapping

Retired identifiers remain valid references to the historical policy under which work occurred. They are not reused. The following consolidations replace their operative requirements once v1.2 becomes effective.

| Retired ID | Consolidated into | Subject |
|---|---|---|
| GOV-002 | GOV-001 | Dedicated development branch |
| GOV-004 | GOV-003 | Acceptance before deployment |
| GOV-006 | GOV-003 | Stable releases and rollback |
| GOV-007 | GOV-011 | Development lifecycle |
| GOV-009 | GOV-008 | Milestone management |
| GOV-010 | GOV-008 | Status synchronization |
| GOV-013 | GOV-012 | Commit and push authorization |
| GOV-015 | GOV-014 | Closure authorization |
| GOV-018 | GOV-017 | Capability boundaries |

## 3. Development workflow

| Stage | Activity | Issue status |
|---|---|---|
| Plan | Define scope, create or reuse Issues, record acceptance criteria, identify branch and milestone, and obtain implementation approval. | Backlog |
| Execute | Prepare changes in an isolated working copy on the approved development branch; run applicable tests and resolve in-scope defects. | In progress |
| Review | Present the actual candidate and evidence for owner acceptance and commit/push authorization. | In review |
| Commit and complete | Commit only the authorized candidate, verify the exact resulting files and commit, record evidence, and close eligible Issues. | In review → Done |
| Release and milestone completion | Satisfy applicable release gates, complete remaining Issues, record milestone evidence, obtain separate milestone closure approval and verify closure. | Done after verified completion |

An approved scope may cover one Issue, a group of Issues or an explicitly defined milestone/release scope. No separate start authorization is needed for each Issue already covered. Discussion or general planning alone does not authorize implementation.

The assistant selects manageable batches based on dependencies, risk, shared files, test overlap, available tools and capacity. Related or independent Issues may be executed together when safe; dependent or complex work remains sequential when appropriate. Each Issue retains its own acceptance criteria and evidence. Do not force batching or sacrifice verification to increase throughput.

Reuse applicable test results only when the evaluated candidate and affected behavior remain valid; otherwise rerun the necessary checks. Consolidate regression runs and acceptance instructions, while distinguishing new executions from carried-forward evidence. Never count the same execution twice within a consolidated total. Failed review or testing returns affected work to In progress. Resolve routine recoverable problems independently within scope; a materially changed candidate requires renewed applicable testing, review and authorization. Escalate blockers, material unexpected results, scope changes, consequential decisions, required acceptance tests and unsupported manual operations. Pause only the affected work where other approved work can safely continue.

## 4. Tracking and completion

### Issues and milestones

GitHub Issues are the primary technical task and evidence records. Check for existing Issues before creating new ones. Use Appendix A, initially unchecked criteria, accurate metadata and relevant dependencies. Record only actual verified progress. Assign release-related Issues to appropriate milestones or identify pending assignment; do not invent a fixed milestone count. Use milestone names `vX.X.X | M# — Milestone Name` and preserve their original objectives.

Use exactly one workflow label on each managed Issue; preserve descriptive labels. Synchronize actual status during active work sessions and verify updates. Milestone descriptions use the same status names. Coordinate unsupported updates with the owner. Projects boards are optional; synchronize them when used without bypassing approval requirements. No unattended monitoring is implied.

| Status | Issue label | Meaning |
|---|---|---|
| Backlog | `status: backlog` | Documented work not started. |
| In progress | `status: in progress` | Approved work or testing underway. |
| In review | `status: in review` | Awaiting acceptance, authorization, commit verification or completion. |
| Done | `status: done` | All applicable requirements and evidence satisfied; authorized closure verified. |

### Completion evidence

Before closing an Issue, verify its actual acceptance criteria, authorized implementation commit or evaluated commit, applicable test results and acceptance, then update the original checkboxes and post the concise Appendix B comment. Research or test-only work references the evaluated commit; when none applies, document the reason and obtain owner approval of the exception. Never create meaningless commits or fabricate evidence. Verify the resulting label and closure state; report and reconcile failed transitions. Use non-closing Issue references until closure requirements are satisfied; do not enable automation that bypasses them.

For milestones, verify all required Issues are completed or explicitly deferred with owner approval, a reason and a follow-up Issue or backlog reference. Never silently remove unfinished work to achieve completion. Preserve the objective and use Appendix C for consolidated evidence and separately authorized closure. Do not report a pending manual update as completed.

## 5. Authorization and release gates

### 5.1 Approval matrix

| Operation | Authorization |
|---|---|
| Read repository records, research and discuss proposals | Routine, read-only |
| Track agreed work, update criteria/status/evidence, assign existing milestones and create approved development branches | Within approved scope |
| Start or batch already approved Issues, make routine in-scope implementation decisions, prepare local candidates and run tests | Within approved scope; no repeated start approval |
| Implement new work or expand approved scope | Explicit owner approval |
| Accept the actual implementation candidate, including applicable owner tests | Owner acceptance before commit |
| Commit and push | Explicit approval of the completed, reviewed candidate and target branch |
| Create a pull request | Explicit owner approval |
| Mark Issues Done and close them | Explicit or applicable standing Issue closure authorization after all requirements pass |
| Reopen Issues or mark milestones Done, close or reopen milestones | Explicit owner approval |
| Merge a pull request, deploy, publish a release or create/change release tags | Explicit approval identifying the applicable operations |
| Delete branches/files/Issues/milestones, reset or force-push refs, rewrite history, archive, transfer or delete the repository | Explicit owner approval |
| Change settings, visibility, access, collaborators, permissions, protections, workflows or Pages configuration | Explicit owner approval |
| Revise governance or perform production rollback | Explicit owner approval |

Approvals may be consolidated when the owner explicitly identifies the work and operations being authorized and applicable prerequisites have been met. Candidate acceptance and commit/push authorization may be given together for the actual reviewed candidate; initial scope approval does not authorize a later commit, PR, merge or release. If approval is ambiguous, pause the affected operation and clarify. No automatic merge or closure may bypass authorization.

Standing Issue closure authorization must be explicitly granted and identify its scope (for example, a defined milestone or release). It remains valid only within that scope until revoked, expired or fulfilled. It does not waive acceptance criteria, authorize reopening, milestone closure, commits, PR creation, production operations or destructive changes. Do not assume authorization carries into a new release. The owner may revoke or narrow standing authorization at any time; if applicability is unclear, obtain clarification.

### 5.2 Candidate review and commit

Present the completed candidate, concise change summary, added/modified/deleted file inventory or exact diff, related Issues and milestone, actual tests, limitations, target branch, proposed commit message and applicable acceptance results. For documentation-only work, review and acceptance of the complete document is the applicable acceptance test unless additional checks are required.

After explicit commit/push approval, commit only the reviewed changes and verify the resulting commit and file contents against the accepted candidate. No silent additions or material changes after approval. Grouping work does not remove any Issue's acceptance requirements.

### 5.3 Production and publication

Before requesting merge/deployment authorization, verify approved release scope, prerequisite Issue evidence, applicable regression and pre-deployment acceptance, exact PR review, private backup readiness and rollback readiness. Identify automatic deployment consequences before authorization. Merge and deploy only after applicable testing and explicit approval. Verify deployment and applicable production acceptance before official publication; obtain explicit authorization for the tag and release. Verify the published tag resolves to the accepted production commit and retain previous stable releases and rollback references. Branch cleanup follows publication and requires separate explicit authorization and verification of unmerged work and history preservation. A completed development milestone alone does not authorize production operations.

## 6. Documentation, communication and responsibilities

### Documentation

Keep public records relevant to application functionality, architecture, operation, maintenance, security, testing or development. Include technical decisions, public research, defects, verified results and commit references when useful. Record authorization using the minimum necessary role-based confirmation and date, not conversational transcripts or unnecessary administrative history. Link to existing evidence instead of repeating it.

Never publish private wallet contents or backups, personal financial or identifying information, credentials, secrets, private conversations or unrelated personal details. Use fictional or otherwise non-private test data. Sanitize screenshots, logs and test artifacts before publication; withhold questionable material and request review when necessary. Approval of technical work is not permission to disclose private information. Preserve sufficient evidence to reproduce or verify relevant work without exposing private data.

### Communication and handoffs

Routine reports state what changed, results, meaningful exceptions, next steps and any required owner action. Include relevant Issue/milestone and commit/PR links, affected files or scope, and production/settings impact when applicable. Disclose decisions made without explicit guidance, limitations and failures; distinguish owner-reported from independently verified evidence. Use concise combined reports rather than repeated historical results. Expand detail for complex changes, acceptance instructions, significant defects, audits and release or milestone reviews when warranted.

Use interactive acceptance checklists or approval controls and copy-ready handoffs where useful. Do not interrupt for routine updates or recoverable in-scope issues that can be handled safely. When involvement is necessary, explain the specific decision or action, expected result and evidence needed. Work takes place in active sessions; do not promise unattended progress.

| Responsibility | Assistant | Owner |
|---|---|---|
| Direction and scope | Research, plan and execute approved scope | Set direction and approve scope |
| Development and tracking | Implement, test, manage Issues and evidence, choose batches | Perform applicable manual acceptance and consequential approvals |
| Repository operations | Perform supported authorized operations and verify results | Perform unsupported actions and authorize protected operations |

Use supported operations only; reassess capabilities when tools change. Do not bypass unavailable actions through undocumented endpoints, additional credentials or unapproved integrations. For unsupported operations, provide precise instructions and copy-ready content, obtain confirmation, and independently verify through supported reads when possible. Otherwise label results as owner-reported. Recheck repository state when resuming as needed. No unsupported action may be represented as completed or verified.

## 7. Third-party compliance

Use public factual reward information and independently written summaries with source links and verification dates. Respect terms, licensing, copyright, trademarks, intellectual property, privacy and access restrictions. Do not copy protected materials, imply issuer affiliation, bypass access restrictions, collect private account data or introduce unauthorized integrations, scraping or copyrighted assets. Suspend affected work if permissions are unclear; attribution alone does not establish compliance.

## 8. Policy management and revision history

The approved policy on `main` is authoritative. New rules receive unique identifiers; existing identifiers and historical references are preserved through documented mappings. Do not silently change or remove rules. Policy revisions require explicit owner approval of the complete draft, authorized commit/push on a dedicated documentation branch, explicit PR creation approval and separate merge approval. Synchronize approved policy into active branches through authorized changes when required. An unmerged draft does not supersede the active policy.

Reconcile historical work honestly: record actual commits and acceptance status, obtain outstanding approvals, and never backdate or fabricate authorization or silently revert, rewrite or remove history. Do not retroactively rewrite historical Issues simply because a rule was consolidated.

| Version | Date | Description |
|---|---|---|
| 1.0 | December 10, 2026 | Initial six-rule policy. |
| 1.1 | December 10, 2026 | Expanded to 19 rules, formal workflow, approval gates and evidence templates. |
| 1.2 | December 11, 2026 | Consolidates 19 rules into 10; adds continuous progression, scoped standing closure authorization, manageable batching, consolidated tests and approvals, concise reporting, relevant/private-safe documentation, simplified handoffs and exception-based escalation. |

## Appendix A. Issue description

Objective, Tasks and Acceptance Criteria are required. Optional sections only when relevant. Use existing labels and milestone metadata rather than duplicating them.

```markdown
## Objective
Intended application or maintenance outcome.

## Tasks
- [ ] Task

## Acceptance Criteria
- [ ] Verifiable requirement
- [ ] Applicable testing passes.

## Cards in Scope (optional)
- [ ] Card or template

## Scope Note (optional)
Exclusions, limitations or dependencies.

## Related Requirements (optional)
Related Issues or applicable requirements.
```

## Appendix B. Issue completion comment

Use actual results, full verified commit SHA links or evaluated commit references, and a verified diff/file reference. Include branch and milestone when applicable; keep approvals minimal. Use N/A with a reason where a test does not apply, and reference approved exceptions. Mark criteria and close only under Section 4 and the approval matrix.

```markdown
## Completed — RewardWallet vX.X.X | M#

### Completed Work
Technical outcome.

### Evidence
- Commit(s): full SHA and link; diff or affected files.
- Branch / milestone:
- Tests and acceptance: actual results; carried-forward or N/A where applicable.
- Defects / limitations: relevant exceptions or follow-up references.

### Authorization
- Acceptance / commit / closure: confirmed as applicable, date and minimal evidence reference.
- Completion date:
```

## Appendix C. Milestone descriptions

Preserve the original objective. Use the completed record only after the required evidence and separate milestone closure approval have been verified. Reference individual Issue evidence rather than repeating it; coordinate and verify manual save/closure when needed.

### C.1 Initial

```markdown
## Objective
Overall deliverable and scope boundaries.

**Status:** Backlog
```

### C.2 Completed

```markdown
## Objective
Preserve the original objective.

**Status:** Done

## Completion Summary
Delivered scope and associated Issues with final statuses.

## Implementation Commits
Verified full SHA links and relevant release/PR references.

## Testing Results
Applicable automated, regression and owner acceptance results; distinguish carried-forward evidence.

## Completion
- Owner closure authorization and completion date:
- Known defects, limitations or approved deferrals: reason and follow-up reference.
```
