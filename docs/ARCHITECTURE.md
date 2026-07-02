# Sonolynx SaaS Technical Architecture Guide

This document provides an in-depth look at the architecture, design patterns, and engineering choices powering the Sonolynx SaaS website and clinical dashboard prototype.

## 1. Core Architecture Philosophy

The platform is engineered to maintain a distinct boundary between the high-impact marketing surfaces and the high-security clinical worksheets. This approach ensures maximum rendering speed for public users while protecting patient data workflows.

## 2. Directory Layout & Module Structure

The project follows a standard structured module organization, maximizing module reuse and minimizing path resolution friction.

### 2.1 The Components Directory (`/src/components`)

Contains reusable UI elements:
- `/site`: Marketing landing page components (Hero, Navbar, Footer, LandingSections, Pricing).
- `/dashboard`: Subscription status, billing charts, and user setting interfaces.
- `/ui`: Accessible primitive design patterns based on Radix UI and raw utility layout styles.

### 2.2 The Routes Directory (`/src/routes`)

Leverages file-system routing powered by TanStack Router:
- `__root.tsx`: Standard page shell providing global layout structure, ModalsProvider setup, and shared metadata configurations.
- `index.tsx`: Main marketing homepage with deferred, lazy-loaded interactive layouts.
- `pricing.tsx`: Plan tiers and billing comparisons.
- `billing.tsx` & `/account`: Account status screens.

### 2.3 The Library Directory (`/src/lib`)

Houses framework-agnostic core logic:
- `/pricing`: Centralized tier gates, pricing formulas, and discount variables.
- `/subscription`: Mock subscription APIs, stripe handler specifications, and schema definitions.
- `supabase.ts`: Supabase browser client wrapper with environment-aware node fallback.

### 2.4 Project Configuration Files

- `vite.config.ts`: Vite compilation setup optimized for local compilation and TanStack Start route compilation.
- `wrangler.jsonc`: Cloudflare edge execution target variables.
- `fly.toml`: Container specifications for fly.io micro-services.

## 3. Client-Side Routing and Page Loading

We utilize TanStack Router to ensure type-safe navigation and seamless user journeys.

### 3.1 Type-Safe Router Integration

By utilizing compiler-generated route trees (`src/routeTree.gen.ts`), every internal link is strictly verified at build-time. This eliminates standard 404 page-load errors during user transitions.

### 3.2 Deferred Component Loading

Non-essential page elements (like full sign-in dialog modules or advanced pricing sheets) are lazy-loaded behind standard `Suspense` boundaries to lower initial paint weight under 1.2 seconds.

## 4. State Management Integration

State isolation is highly critical when displaying mixed billing and clinical data variables.

### 4.1 TanStack Store Foundations

We leverage TanStack Store for application state management, providing responsive and lightweight reactive updates without the overhead of Redux or heavy boilerplate wrappers.

### 4.2 Local Context & Modals Providers

For UI-specific settings (such as auth modal visibility or dark-mode preferences), we utilize isolated React Context providers to prevent broad render-cycles.

## 5. Server-Side Rendering (SSR) Architecture

To optimize SEO and speed, pages are pre-rendered on the server side using modern SSR mechanisms.

### 5.1 Hono Server Shim

The server utilizes Hono to handle the Cloudflare-targeted worker build within standard Node environments. This bridges local development and edge production rollouts.

### 5.2 Server-Side Error Isolation

The server shim implements standard SSR error boundaries. If a component fails to render during server execution, the system serves a fallback branded HTML block rather than crashing the entire response.

## 6. Styling System and Component Design

We utilize Tailwind CSS v4 to achieve a modern, cohesive medical dashboard layout.

### 6.1 Theme Token Configuration

All primary accents, backgrounds, and borders are defined using standard HSL CSS variables, allowing easy site-wide rebranding (such as shifting from the old teal to the premium navy brand tone).

### 6.2 Responsive Design Guidelines

Components use relative layout sizes and mobile-safe media attributes. Advanced animation frames are automatically bypassed on mobile devices or system setups requesting reduced motion.

## 7. Supabase Database Integration

The platform is designed to store structured client profiles and authorization states in Supabase.

### 7.1 Database Schema Mapping

User entities are separated into unique organizations:
- `organizations`: Enterprise/Clinic profiles.
- `users`: Member credentials and role relationships.
- `subscriptions`: Stripe billing status mappings.

### 7.2 Profile Auto-Synchronization

Changes made inside user profile settings are automatically synced to the database via real-time hooks, ensuring consistent state across devices.

## 8. Billing & Stripe Architecture

The billing lifecycle is managed through modular feature gates and plan configurations.

### 8.1 Tier Feature Gates

Plans are defined in `src/lib/pricing/plans.ts` and gated at the route level. Features like the DICOM imaging component are restricted to the Enterprise tier, and limits are enforced dynamically.

### 8.2 Stripe Webhook Handling Specifications

Stripe webhook endpoints are configured to listen for checkout success, invoice payment, and subscription changes to update database states asynchronously.

## 9. HL7 & DICOM Medical Imaging Integration

As a diagnostic platform, Sonolynx supports robust medical data workflows.

### 9.1 HL7 Message Queue Setup

Clinical data transmission uses HL7 messaging standards. High-performance queues store failed messages locally and retry sending during network disruptions.

### 9.2 DICOM Parser & Viewer Integration

The front-end integrates standard DICOM parsers. DICOM image slices are rendered client-side on HTML5 canvases using modern WebGL acceleration.

## 10. Compliance & System Safety

To support clinical deployments, safety boundaries are designed at every layer.

### 10.1 Encryption Boundaries

All patient identifiers are encrypted client-side before submission to internal DB nodes, keeping the database zero-knowledge.

### 10.2 Role-Based Access Enforcement

Access permissions are checked at the gateway level. Standard users are blocked from loading administrative controls or changing workspace parameters.

## 11. Performance Boundaries & Monitoring

We track bundle sizes and rendering cycles to maintain sub-second response times.

### 11.1 Route-Based Code Splitting

Every major dashboard page is split into its own Javascript chunk, ensuring users only download the assets required for their immediate view.


---
*Technical architecture reviewed and authorized by the Engineering Lead.*
