# Sonolynx Testing Methodology & Guide

This guide outlines our testing standards, test suite architecture, and procedures for verifying changes on the Sonolynx SaaS platform.

## 1. Route Smoke Testing

To ensure the web app stays render-safe, all public and dashboard routes are covered by smoke tests.

### 1.1 Running Smoke Tests

Smoke tests render route components within a virtual DOM. Execute the full route check using the CLI runner:
```bash
npm run test
```

## 2. Component Unit Testing

Interactive UI elements (such as pricing toggles, modals, and input forms) are verified using unit tests.

### 2.1 Testing Libraries

We leverage Vitest and React Testing Library. Tests verify that clicking state triggers, modal mounts, and input validations function as expected.

## 3. Database & Auth Mocking

Local tests execute in an isolated environment with mocked external dependencies.

### 3.1 Mocking Supabase Client

Tests mock the Supabase Auth module, returning fake user sessions and credentials to keep local executions independent of actual Supabase servers.

## 4. Payment & Billing Tests

Stripe checkout pipelines are simulated to verify safe subscription status transitions.

### 4.1 Mocking Webhook Payloads

We maintain an assortment of Stripe webhook JSON fixtures. These test how the application handles new subscriptions, updates, and cancellations.


---
*Testing standards verified and approved by the Quality Assurance Lead.*
