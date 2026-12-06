# EACRMS — Software Configuration Management Plan

## Document Control

| Field | Description |
| --- | --- |
| Document title | Software Configuration Management Plan for EACRMS |
| Document ID | EACRMS-SCMP-001 |
| Version | 0.1 — Draft for review |
| Prepared date | 08 November 2026 |
| Submission date | 10 November 2026 |
| Project | Ethiopian Athletics Competition and Roster Management System |
| Repository reference | https://github.com/Ged45/eacrms-backend (known backend repository; current contents must be verified) |
| Primary reference | IEEE Std 828-2012, as specified in the assignment |

### Revision History

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 0.1 | 08-Nov-2026 | Initial EACRMS-specific SCMP draft | For review |

### Approval

| Approval role | Name | Decision | Signature / date |
| --- | --- | --- | --- |
| Project Supervisor / Lecturer | To be completed | Pending |  |
| Project Manager / Team Lead | To be assigned | Pending |  |
| Configuration Manager | To be assigned | Pending |  |
| Technical Lead | To be assigned | Pending |  |

Note: This is a proposed plan. The approval fields must be completed by the appropriate project/course authorities.

## Executive Summary

This Software Configuration Management Plan (SCMP) defines the policies, responsibilities, procedures, tools and records that will be used to manage changes to the Ethiopian Athletics Competition and Registration Management System (EACRMS). It is intended to keep project artifacts in a known, controlled and traceable state throughout requirements analysis, design, implementation, testing, deployment and maintenance.

The plan applies the SCM concepts taught in the course: configuration planning; the four core activities of configuration identification, configuration control, configuration status accounting and

configuration auditing; and the enabling practices of version control and build and release management. It is tailored to the known EACRMS development context, including a Node.js/Express/TypeScript backend, Prisma and PostgreSQL, GitHub source control and Docker-based deployment. Other client applications and integrations are included only where confirmed as part of the approved EACRMS scope.

## 1. Introduction

### 1.1 Project Background

The Ethiopian Athletics Competition and Roster Management System (EACRMS) is intended to support the management of athletics-related information and activities. Based on the known project requirements and development context, the system includes user and role management, athlete and coach registration, club registration and verification, competition-related functionality, identity-verification integration, audit logging and supporting APIs. The approved Project Requirements Document (PRD) remains the authoritative source for the complete product scope.

### 1.2 Purpose

The purpose of this SCMP is to establish a consistent approach for identifying, controlling, tracking, reviewing, storing and releasing EACRMS configuration items. It defines how the project team will prevent uncontrolled modifications, conflicting versions, loss of work and releases that cannot be traced to their approved source artifacts.

### 1.3 Scope

This plan governs the SCM activities applied to EACRMS artifacts, including:

- Project requirements, plans, specifications and design documents.

- Architecture diagrams, database designs, Prisma schemas and migration scripts.

- Backend source code and frontend or mobile source code where included in the approved scope.

- API specifications, interface definitions and integration-related artifacts.

- Application configuration templates and deployment configuration files.

- Test plans, test cases, test scripts, test data definitions and test reports.

- Build outputs, release packages, release notes and deployment instructions.

- Change requests, approvals, status reports, audit reports and baseline records.

SCM applies across the project lifecycle, from requirements analysis through maintenance.

### 1.4 Limitations and Assumptions

- The approved PRD and current project repositories determine which modules and artifacts actually belong to EACRMS.

- The backend repository identified in the project history is a known source-control location; its current branch, contents and settings must be checked by the team.

- Frontend, mobile and external integration artifacts must be included only when confirmed in the approved project scope.

- Actual team member names and approval authorities will be entered after assignment by the project team.

- Production secrets and private credentials are excluded from source control and from this document.

## 2. SCM Objectives and Policy

The EACRMS SCM process has the following objectives:

- Maintain identification and traceability of software artifacts that require control.

- Ensure that changes are justified, reviewed, authorized, implemented and verified.

- Maintain a reliable history of artifact versions and the ability to retrieve previous approved states.

- Keep the status of configuration items, changes and baselines visible to the project team.

- Verify that controlled artifacts are complete, correct and consistent with approved requirements.

- Support repeatable builds and releases that can be traced to source revisions and test evidence.

- Reduce errors, conflicting updates, lost work and maintenance difficulties caused by unmanaged change.

Project policy: no controlled project artifact may be changed outside the agreed version-control and change-control procedures, except for an urgent corrective action that is documented and reviewed as soon as practicable. Approved baselines must not be modified arbitrarily.

## 3. SCM Organization and Responsibilities

The following roles are proposed for EACRMS. The project team should assign actual names and ensure that decision authority is clear.

| Role | Responsibilities |
| --- | --- |
| Project Manager / Project Lead | Coordinates project work, provides resources, resolves escalated issues and approves project-level priorities. |
| Configuration Manager | Maintains the SCMP, CI register, change register, baseline records and status reports; coordinates SCM activities. |
| Configuration Control Board (CCB) | Reviews significant change requests and approves, rejects or defers them based on impact, risk, cost, schedule and project objectives. |
| System / Technical Lead | Evaluates technical impacts and dependencies; reviews architecture and implementation decisions. |
| Developers | Follow repository and branching rules; submit changes for review; update related documentation and tests. |
| QA / Test Lead | Plans and records testing; verifies changes; reports defects and test status. |
| Configuration Auditor / Reviewer | Checks completeness, correctness and consistency of selected configuration items and baselines. |
| DevOps / Release Manager | Coordinates builds, deployment and releases; records source revisions, build evidence and rollback information. |
| Repository Administrator | Manages repository access, branch protections, tags and repository settings. |
| Stakeholders / Users | Submit change requests and report defects or requested improvements. |

Note: For a small student team, one person may perform multiple roles. However, change approval and independent review should be separated where practical.

## 4. SCM Planning and Resources

### 4.1 Planning Approach

SCM planning is the foundation that defines how the core SCM activities will be carried out. For EACRMS, planning establishes the controlled artifact scope, responsibilities, tools, approval paths, reporting practices, audit points and release controls. The Configuration Manager coordinates this plan with the Project Manager and Technical Lead.

### 4.2 SCM Activities Across the Lifecycle

| Lifecycle stage | SCM application |
| --- | --- |
| Requirements | Control requirements documents and record approved requirement changes. |
| Design | Maintain controlled architecture, database and interface design artifacts. |
| Implementation | Use version control, code review and change records for source-code changes. |
| Integration and testing | Control integrated versions and retain test plans, results and defect records. |
| Deployment and release | Build from approved revisions; record release contents, approvals and deployment evidence. |
| Maintenance | Process defect fixes and enhancements through change control; preserve earlier baselines and releases. |

### 4.3 Tools and Infrastructure

| Purpose | Known / proposed tool | SCM use |
| --- | --- | --- |
| Source control | Git and GitHub | Version history, branches, pull requests, tags and repository access control. |
| Backend platform | Node.js, Express and TypeScript | Control application source and package definitions. |
| Database | PostgreSQL and Prisma | Control schema, migration history and seed scripts. |
| Containerization | Docker and Docker Compose | Control image build and service configuration files. |
| CI/CD | GitHub Actions, where present in the current repository | Control workflow definitions and retain build/deployment run evidence. |
| API documentation | OpenAPI / Swagger | Version API contracts with related implementation changes. |
| Testing | Project test tools, to be confirmed | Control test code and retain execution results. |
| Secrets | Protected environment variables or an approved secret store | Keep credentials outside source control. |

### 4.4 SCM Resources

- People: project lead, configuration manager, developers, tester/reviewer and release/deployment owner.

- Technical resources: Git repository, development environment, database environment, build tools and deployment environment.

- Records: requirements, CI register, change requests, review evidence, test results, status reports, audit reports and baseline/release manifests.

- Time: SCM reviews, testing, audits and documentation updates must be included in project scheduling.

## 5. Configuration Identification — Planned Process

Configuration identification determines which project artifacts must be controlled, defines their boundaries and assigns unique identifiers. For EACRMS, the Configuration Manager will coordinate with technical owners to identify the relevant requirements, design documents, source code, database artifacts, API definitions, configuration files, tests and release materials. Each selected item will be recorded in a separate Configuration Item Inventory.

The identification activity will follow these steps:

1. Review the approved PRD, architecture and repository contents to identify candidate artifacts.

1. Decide which artifacts require independent configuration control.

1. Group the selected items into appropriate categories, such as requirements, design, source code, database, API, configuration, testing, deployment and documentation.

1. Assign each controlled item a unique identifier and record its owner and storage location.

1. Define naming and version-identification rules for controlled items.

1. Identify relationships and dependencies among the items.

1. Review and approve the inventory before using it as the official configuration register.

Note: The detailed EACRMS CI inventory, unique identifier list, naming convention document and completed identification records are separate deliverables for the November 12 Configuration Identification submission. They are intentionally not included in this November 10 SCMP document.

## 6. Configuration Control and Change Management

### 6.1 Policy

Configuration control is the formal process for managing changes to controlled software components. Every proposed change must be justified, evaluated, decided, implemented and verified. Changes affecting approved requirements, architecture, database structure, security, interfaces, baselines or releases require documented authorization.

### 6.2 Change-Control Workflow

| Step | Activity | Required record |
| --- | --- | --- |
| 1. Request | Requester describes the change, reason, urgency and affected project area. | Change Request (CR) |
| 2. Register | Configuration Manager assigns a unique CR number and records the request. | Change register entry |
| 3. Analyze | Technical owner evaluates impact on requirements, design, code, database, security, testing, schedule and cost. | Impact analysis |
| 4. Decide | CCB or delegated authority approves, rejects or defers the request. | Decision and approver record |
| 5. Implement | Developer implements the approved change using the repository workflow. | Branch, commit and pull request |
| 6. Verify | Reviewer and QA verify the change and run relevant tests. | Review and test evidence |
| 7. Update | Update affected controlled artifacts and their status records. | Updated records and documentation |
| 8. Close | Confirm the change is accepted and complete. | CR closure record |

### 6.3 Change Priorities

| Priority | Meaning | Handling |
| --- | --- | --- |
| Critical | A serious defect, security issue or service-impacting problem. | Escalate immediately; use expedited approval and document the decision. |
| High | A significant functional or technical issue affecting important project objectives. | Prioritize for the next suitable change cycle. |
| Normal | A standard enhancement, correction or requirement adjustment. | Process through the normal CCB/review cycle. |
| Low | A minor improvement with limited impact. | Schedule when resources are available. |

### 6.4 Emergency Changes

An emergency change may use an expedited decision path when waiting for the normal review would create unacceptable risk. The reason, authorizer, affected items, implementation details and verification results must still be recorded. The change must receive retrospective review and the relevant configuration records must be updated.

## 7. Configuration Status Accounting and Reporting

Configuration Status Accounting (CSA) is the structured recording and reporting of the current state and history of configuration items, changes and baselines. It provides visibility to the project team and supports management decisions and audits.

### 7.1 Information to Record

- Configuration item identifier, name, category, owner and storage location.

- Current version or revision and status.

- Baseline or release in which the item is included.

- Related change requests and their states.

- Pending changes, approvals and implementation progress.

- Outstanding defects, risks, audit findings and corrective actions.

- Date of last update and person responsible for the update.

### 7.2 Status Reporting

The Configuration Manager will prepare status reports at agreed project milestones and before major reviews or releases. A report should summarize:

- Current configuration item status and version information.

- Open, approved, rejected, deferred and completed change requests.

- Current baseline/release state and changes pending against it.

- Outstanding defects, risks, audit findings and corrective actions.

- Items requiring decisions, resources or management attention.

### 7.3 Record Maintenance

Status records must be updated when an item is created, reviewed, approved, changed, baselined, superseded or retired. Records should be stored in the controlled project documentation area and be accessible to authorized team members.

## 8. Configuration Auditing

### 8.1 Purpose and Audit Principles

Configuration auditing is a formal review of configuration items and related records to determine whether they conform to requirements and approved configuration information. Audits provide objective evidence of product integrity. The audit focus for EACRMS will include completeness, correctness and consistency.

### 8.2 Audit Types

| Audit type | Purpose in EACRMS |
| --- | --- |
| Functional Configuration Audit (FCA) | Checks whether the tested system functions satisfy the approved functional requirements. |
| Physical Configuration Audit (PCA) | Checks whether the delivered software and its documentation correspond to the approved configuration records. |
| Baseline Audit | Checks that the proposed or approved baseline is complete, consistent, identifiable and supported by approval and verification evidence. |

### 8.3 Audit Process

1. Plan the audit by defining scope, criteria, items, reviewers and schedule.

1. Execute the review of selected items, records, approvals and verification evidence.

1. Document findings, gaps and non-conformances.

1. Report conclusions to the Project Manager and relevant team members.

1. Assign corrective actions, owners and due dates; track them to closure.

### 8.4 Audit Deliverables

- Audit report summarizing scope, evidence and conclusions.

- Non-conformance list identifying issues that require correction.

- Corrective-action record showing responsible persons, due dates and closure evidence.

Note: Configuration auditing is not a replacement for quality assurance. QA evaluates how work is performed; configuration auditing verifies the integrity and conformity of the controlled product and its records.

## 9. Version Control and Baseline Management

### 9.1 Version Control Policy

Git is the proposed version-control system for EACRMS source code and supported project documents. The known backend repository is https://github.com/Ged45/eacrms-backend. The team must verify the active repository structure and branch strategy before applying or changing repository settings.

- Commit related changes in small, understandable units with descriptive messages.

- Use feature or fix branches for isolated work where the repository workflow supports them.

- Review changes through pull requests before merging into the stable integration branch, where collaboration settings permit.

- Keep dependency lockfiles, database migration history and relevant configuration templates under version control.

- Do not commit real credentials, private keys, access tokens or production environment files.

- Use tags to identify approved baselines and releases; retain the exact commit associated with each tag.

- Preserve earlier approved versions so that they can be retrieved for comparison, testing or rollback.

### 9.2 Baseline Management Policy

A baseline is a formally approved, frozen snapshot of agreed software artifacts at a defined project milestone. It provides a stable reference point for development, testing, change management and progress measurement. Baselined items must not be modified arbitrarily; proposed changes must follow the change-control process.

### 9.3 Baseline Types

| Baseline | EACRMS meaning |
| --- | --- |
| Functional Baseline | Approved system requirements describing what EACRMS is expected to do. |
| Allocated / Design Baseline | Approved system architecture, subsystem design, interfaces and database design describing how requirements will be implemented. |
| Product Baseline | Approved released software and its associated documentation. |

### 9.4 Baseline Establishment Procedure

1. Identify and select the correct versions of the configuration items for the milestone.

1. Build and test the selected integrated set to verify that it works as intended.

1. Conduct a formal review with the project team and CCB or authorized reviewers.

1. Resolve blocking issues or document accepted exceptions and their authorization.

1. Approve the baseline and tag the exact source-control revision.

1. Record the baseline contents, commit identifier, test evidence and approval.

1. Communicate the new baseline to all relevant team members.

### 9.5 Baseline Change

After a baseline is approved, a change must be submitted as a change request. The request must identify affected items and include impact analysis. If approved, the change is implemented on a controlled branch, reviewed and tested, then incorporated into an updated baseline or release as appropriate. The previous baseline remains available as a historical reference.

## 10. Build and Release Management

Build and Release Management controls the creation and delivery of software to users. Every EACRMS release should be traceable to approved source revisions and should have supporting build, test and approval records.

### 10.1 Build Controls

- Build from a known source-control revision and record its commit identifier.

- Use controlled dependency definitions and lockfiles.

- Use documented build commands and a known build environment.

- Retain build logs and identify failed or incomplete builds.

- Where Docker is used, record the image name and immutable image digest or tag associated with the release.

### 10.2 Release Controls

- Confirm that the release contents correspond to an approved baseline or approved change set.

- Verify required tests and review findings before release authorization.

- Prepare release notes describing features, fixes, known issues and configuration changes.

- Record release identifier, source commit, build information, test results, approver and deployment target.

- Document deployment and rollback steps.

- Communicate the release and its known limitations to relevant stakeholders.

### 10.3 Rollback and Recovery

If a release causes a serious problem, the release owner and technical lead will assess the impact and use the documented rollback or recovery procedure. The incident, selected recovery version, actions taken and follow-up change request must be recorded.

## 11. Security, Access Control and Backup

- Repository access must be limited to authorized team members according to their project responsibilities.

- Use strong authentication and multi-factor authentication where available.

- Protect stable branches and release tags against unauthorized changes where repository features permit.

- Store production secrets in protected deployment settings or an approved secret manager; keep only safe placeholders in example environment files.

- Review dependency changes and external packages as part of code review.

- Back up important project records and ensure that repository history and release artifacts can be recovered.

- Remove or revise access when a team member no longer requires it.

- Record security-relevant configuration changes and privileged actions where the system supports audit logging.

## 12. SCM Schedule and Milestones

| SCM activity | Planned timing | Expected evidence |
| --- | --- | --- |
| Prepare and review the SCMP | By 10 November 2026 | SCMP document reviewed and submitted |
| Complete Configuration Identification | Separate submission by 12 November 2026 | CI inventory, naming conventions and identification records |
| Establish a project baseline | At an agreed milestone after selection, review and testing | Baseline manifest, source-control tag, commit ID and approval |
| Maintain status accounting | Throughout project development | Updated CI and change status records |
| Conduct configuration audits | At major milestones and before releases | Audit reports and corrective-action records |
| Manage builds and releases | For each build/release candidate | Build evidence, release record and rollback instructions |

Note: This November 10 document defines the SCM approach. The detailed Configuration Identification work is reserved for the separate November 12 submission, as required by the assignment.

## 13. SCM Risks and Mitigation

| Risk | Possible effect | Mitigation |
| --- | --- | --- |
| Uncontrolled changes | Conflicts, defects and loss of traceability. | Apply change requests, code review and controlled branches. |
| Missing or outdated documents | Incorrect implementation and weak handover. | Assign document owners and update documents with related changes. |
| Secrets committed to repository | Credential exposure and security compromise. | Use protected secrets, safe templates and secret scanning; rotate exposed credentials. |
| Database migration problems | Deployment failure or data inconsistency. | Version migrations and test upgrade paths before deployment. |
| Unreproducible builds | Inability to recreate or investigate a release. | Retain lockfiles, build instructions, image identifiers and source commit IDs. |
| Incomplete status information | Poor visibility and delayed decisions. | Maintain status records and review them at milestones. |
| Unapproved baseline changes | Loss of a stable reference state. | Protect approved tags and require formal change approval. |

## 14. SCMP Review, Maintenance and Compliance

The Configuration Manager will review this plan at major project milestones and whenever project scope, team responsibilities, tools or development procedures change materially. Proposed revisions must be versioned, reviewed and approved before becoming the current plan. The project team should periodically check whether the defined SCM procedures are being followed and whether the records provide sufficient evidence of control.

This plan is tailored to EACRMS and the course materials. IEEE Std 828-2012 is identified as the primary planning reference because it is specified in the assignment. This document is not a reproduction of the standard; the team should consult an authorized copy for exact normative requirements.

## 15. Conclusion

This SCMP establishes how Software Configuration Management will be performed for EACRMS. It defines the project scope, SCM objectives, responsibilities, tools, configuration identification approach, change-control workflow, status accounting, configuration auditing, version control, baseline management, and build and release controls. Applying these procedures will help the project team maintain a known and stable state of the software, coordinate changes, preserve traceability and deliver software that has been reviewed and verified.

## References

[1] IEEE, IEEE Standard for Configuration Management in Systems and Software Engineering, IEEE Std 828-2012, 2012.

[2] Y. Amedie, Software Configuration Management, Lecture 1: Introduction to SCM, Addis Ababa Science and Technology University, September 2025.

[3] Y. Amedie, Software Configuration Management, Lecture 2: Core SCM Process Activities, Addis Ababa Science and Technology University, September 2025.

[4] Y. Amedie, Software Configuration Management, Lecture 3: Audit and Status Reporting, Addis Ababa Science and Technology University, September 2025.

[5] Y. Amedie, Software Configuration Management, Lecture 4: Organizational Context and Planning, Addis Ababa Science and Technology University, September 2025.

[6] Git documentation, https://git-scm.com/doc.

[7] GitHub documentation, https://docs.github.com/.

[8] Prisma documentation, https://www.prisma.io/docs.
