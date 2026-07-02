# Sonolynx Production Deployment & Rollout Guide

This document details the packaging, deployment pipelines, and edge network configurations for the Sonolynx production systems.

## 1. Container Packaging

Our application is built and packaged inside optimized multi-stage Docker containers.

### 1.1 Multi-Stage Dockerfile Layout

The Dockerfile separates build dependencies from final execution layers, keeping the final container image under 150MB and free of development tools.

## 2. Fly.io Application Orchestration

We deploy the server-side Hono shims to Fly.io containers across globally distributed regions.

### 2.1 Fly Deployment Configurations

Deployments are defined in `fly.toml` and triggered automatically when code is pushed to the main branch after all testing checks pass.

## 3. Cloudflare Edge Network Routing

Static assets and client requests are routed through Cloudflare to optimize performance.

### 3.1 Edge Caching & Invalidation

All marketing layouts are cached on Cloudflare edge nodes. Pushing new updates triggers an automatic purge API call to refresh edge caches globally.

## 4. Rollback and Disaster Recovery

In the event of a post-deployment failure, we follow a strict rollback procedure.

### 4.1 Execution of Rollback

Rollbacks are triggered via standard CLI commands:
```bash
fly deploy --rollback
```
This restores the last verified container immediately.

---
*Deployment guidelines approved by the DevOps Lead.*
