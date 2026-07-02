# Developer Onboarding & Development Guide

Welcome to the Sonolynx development guide. This document serves as the primary technical onboarding playbook for all engineering team members.

## 1. Project Overview

Sonolynx is a modern, clinical workflow SaaS platform designed for structured ultrasound reporting and high-performance radiology data management.

## 2. Prerequisites

Before setting up the repository locally, ensure that your system meets the following software requirements:
- **Node.js**: v20.x or higher
- **npm**: v10.x or higher
- **Docker Desktop**: Required for local container orchestration and database virtualization.

## 3. Quick Start & Setup

To install dependencies and start the development server, run the following commands:

```bash
npm install
npm run dev
```
## 4. Architectural Overview

The project is structured around a high-performance frontend framework, utilizing modern react capabilities and optimal static-site generation pathways.

### 4.1 State Management

We leverage TanStack Store and modern local React hooks to ensure clean unidirectional data flow and minimized render lag.

### 4.2 Routing Mechanics

Routing is dynamically handled via TanStack Router. This provides type-safe routes, fast page transitions, and structured path parameters.

## 5. Coding Standards

To maintain clean and maintainable code:
- Follow ES6+ syntax patterns.
- Use functional components and custom React hooks for styling abstractions.
- Adhere to the strict type constraints of TypeScript.

## 6. API Integration Guidelines

All external and internal REST API calls must be wrapped inside typed services located in the src/services module to handle edge-case exceptions elegantly.

## 7. Environment Configurations

Ensure you have configured a .env file at the root of the project. Copy the template from .env.example and fill out your specific service keys.

## 8. Test Strategy & Execution

To validate code changes, run the project's verification test suites locally before pushing:

```bash
npm run test
```
### 8.1 Router Smoke Tests

Ensure all new main entryways are covered by router smoke tests located in the tests/ directory to prevent unexpected structural breaks.

### 8.2 UI Component Testing

Interactive interface elements (such as modal controllers or clinical tables) should be tested for proper state change verification.

## 9. Supabase Integration

We use Supabase as our secondary data platform for user profile management. Read database keys from the environment variables safely.

### 9.1 Database Migrations

To apply new schema tables, coordinate with team leads to run supabase migration scripts and verify integrity locally first.

### 9.2 Authentication Flows

The user authentication process leverages safe JWT workflows with strict cookie attributes to guarantee reliable and secure patient data isolation.

## 10. Compilation & Bundling

Production compilation is handled via the Vite compiler. To verify production-readiness, execute the build step locally:

```bash
npm run build
```
## 11. Deployment Pipeline

Our primary container deployments are run on Fly.io using dockerized shims. The deployment trigger runs automatically on main-branch push validation.

### 11.1 Docker Configuration

The custom Dockerfile builds an optimized multi-stage build. Do not expose critical secrets or non-essential files inside the image layer.

### 11.2 Edge CDN Caching

Static content is optimized via Cloudflare CDN caching rule headers to deliver sub-100ms response times globally.

### 11.3 Cache Invalidation

When pushing design revisions or major content upgrades, execute the Cloudflare purge script to clear stale edge assets.

## 12. Version Control Guidelines

We utilize standard trunk-based branching workflows. Develop feature components on separate branches and merge back after approval.

### 12.1 Pull Request Requirements

Every Pull Request must be reviewed by at least one maintainer. Ensure typecheck and linting tests pass successfully before requesting review.

### 12.2 Dependency Audits

Regularly review and audit package dependencies for security advisories using the built-in npm audit tools.

### 12.3 Performance Optimization

Keep third-party packages to a minimum. Lazy load heavy page layouts to maintain first-contentful paint performance under 1.2s.

## 13. System Monitoring & Error Logging

Always wrap clinical data fetching pipelines inside central Error Boundary components to prevent entire page UI crashes.

### 13.1 Local SSL Configuration

For features requiring secure cross-origin validation, configure mkcert local cert credentials as outlined in the wiki.

## 14. SEO and Accessibility Compliance

Every static routing index must contain descriptive metadata configurations for crawler indexing and SEO scoring.

### 14.1 Image Optimization

Always specify width/height parameters and explicit loading rules on clinical graphic assets to avoid unexpected page layout shifts.

### 14.2 WCAG Accessibility Rules

Ensure interactive buttons have distinct semantic aria labels to stay fully compliant with clinical software standards.

## 15. Billing Integration

Subscription and transactional flows are processed securely via Stripe. Check client keys and endpoint webhooks inside the platform setup.

### 15.1 Subscription Handling

Ensure monthly and annual billing cycles synchronize accurately via the backend webhook validation routines.

## 16. Clinical Structured Reporting

Sonolynx offers modular ultrasound data schema configurations. Developers must follow standard reporting definitions.

### 16.1 AI-Powered Report Optimization

Clinical summaries are augmented via LLM microservices. Catch network errors to ensure normal reports remain editable if services timeout.

## 17. Patient Data Privacy & Security

We maintain absolute HIPAA compliance standards. Never write patient identifiers to global runtime console logs.

## 18. Troubleshooting Guide

Refer to the following standard resolutions when experiencing local server issues.

### 18.1 Module Load Errors

If Node.js throws a module loading exception, wipe node_modules, delete your lockfile, and run a fresh installation cycle.

### 18.2 Local Hono Server Debugging

Verify environment port configuration if the server fails to initialize properly on your designated localhost port.

### 18.3 Verification Walkthroughs

Ensure the dev console has zero critical rendering errors before final validation of production updates.



*Document last updated and verified by the development lead.*



---
*Document Version History*
- v1.0.0 (May 15, 2026): Initial creation by Tech Lead.
- v1.0.1 (May 18, 2026): Added Docker caching resolutions and module wipe instructions.
