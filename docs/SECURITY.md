# Sonolynx HIPAA Compliance & Security Policy

This document details the compliance architecture, security policies, and technical controls implemented in the Sonolynx SaaS platform to protect patient health data.

## 1. HIPAA Compliance Alignment

We maintain absolute HIPAA compliance across all clinical workspaces. Patient Health Information (PHI) is isolated at the database layer.

### 1.1 PHI Boundary Enforcement

No PHI is permitted to be stored in raw web storage or unencrypted cookies. User identifiers are processed through secure hashing algorithms before transmission.

### 1.2 Log Masking Regulations

We enforce strict data masking rules. The logger dynamically scans payload payloads and automatically censors potential patient names, IDs, and scan dates from global logs.

## 2. Cryptographic Infrastructure

All data moving across Sonolynx is encrypted in transit and at rest using strong cryptographic standards.

### 2.1 Transport Layer Encryption

Connections are restricted to TLS 1.3. Any request made using deprecated TLS versions or raw HTTP is immediately dropped at the load balancer.

### 2.2 Storage-Level Encryption

Database volumes are encrypted using AES-256. Highly sensitive clinical attributes are doubly encrypted at the application level using keys managed in isolated KMS nodes.

## 3. Session Security & Authentication

Authentication mechanisms use secure tokens with short lifetimes to minimize session theft risks.

### 3.1 JWT Token Controls

Supabase session JWTs are stored in HttpOnly cookies with SameSite=Strict and Secure attributes, shielding them from cross-site scripting (XSS) access.

### 3.2 Session Expiration Configuration

User sessions automatically terminate after 15 minutes of inactivity. Session renewal requires re-authentication or verification of a secure refresh token.

## 4. Role-Based Access Controls (RBAC)

Access to patient data and diagnostic worksheets is restricted based on defined user roles.

### 4.1 Medical Role Matrix

- `Admin`: Full workspace and subscription settings.
- `Radiologist`: View queue, sign clinical reports, edit templates.
- `Technologist`: Record worksheets, upload DICOM scans.
- `Patient`: Secure access to finalized PDF reports only.

## 5. System Auditing and Access Logs

Every access, edit, or transmission of medical records is permanently recorded to a secure audit log.

### 5.1 Audit Log Schema

Each entry records:
- `timestamp`: High-precision UTC clock.
- `actor_id`: Hash of the user performing the action.
- `action`: Specific operation (e.g., READ_WORKSHEET).
- `resource_id`: Identifier of the touched clinical record.

### 5.2 Log Tamper Defenses

Audit logs are written to write-once-read-many (WORM) storage. Entries include cryptographic signatures linking them to the preceding log, preventing undetected alteration.

## 6. Vulnerability Mitigation Policy

We proactively manage security risks through regular scans and dependency patching routines.

### 6.1 Dependency Patching Schedules

Automated tooling scans npm packages daily. Critical security patches are reviewed and integrated within 24 hours of release.

## 7. Incident Escalation & Response

In the event of a suspected security boundary breach, we follow a pre-defined escalation plan.

### 7.1 Containment Actions

Suspected accounts are locked, active sessions revoked, and the affected server node is isolated for forensic inspection within 10 minutes of alert.


---
*Security and compliance policy approved by the Security Lead.*
