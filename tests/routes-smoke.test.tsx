import assert from "node:assert/strict";
import { createMemoryHistory } from "@tanstack/history";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  type AnyRoute,
  createRootRouteWithContext,
  createRouter,
  RouterContextProvider,
} from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import React from "react";
import type { ComponentType } from "react";

import { ModalsProvider } from "../src/hooks/useModals";
import { Route as IndexRouteImport } from "../src/routes/index";
import { Route as PricingRouteImport } from "../src/routes/pricing";
import { Route as BillingRouteImport } from "../src/routes/billing";
import { Route as AccountSubscriptionRouteImport } from "../src/routes/account/subscription";
import { Route as CheckoutSuccessRouteImport } from "../src/routes/checkout.success";
import { Route as CheckoutCancelRouteImport } from "../src/routes/checkout.cancel";

const ROUTES = [
  { path: "/", route: IndexRouteImport },
  { path: "/pricing", route: PricingRouteImport },
  { path: "/billing", route: BillingRouteImport },
  { path: "/account/subscription", route: AccountSubscriptionRouteImport },
  { path: "/checkout/success", route: CheckoutSuccessRouteImport },
  { path: "/checkout/cancel", route: CheckoutCancelRouteImport },
] as const;

const smokeRootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({});

type SmokeRouteModule = {
  update: (options: { id: string; path: string; getParentRoute: () => AnyRoute }) => AnyRoute;
  options?: {
    component?: ComponentType;
  };
};

const smokeRouteTree = smokeRootRoute._addFileChildren({
  IndexRoute: (IndexRouteImport as unknown as SmokeRouteModule).update({
    id: "/",
    path: "/",
    getParentRoute: () => smokeRootRoute,
  }),
  PricingRoute: (PricingRouteImport as unknown as SmokeRouteModule).update({
    id: "/pricing",
    path: "/pricing",
    getParentRoute: () => smokeRootRoute,
  }),
  BillingRoute: (BillingRouteImport as unknown as SmokeRouteModule).update({
    id: "/billing",
    path: "/billing",
    getParentRoute: () => smokeRootRoute,
  }),
  AccountSubscriptionRoute: (AccountSubscriptionRouteImport as unknown as SmokeRouteModule).update({
    id: "/account/subscription",
    path: "/account/subscription",
    getParentRoute: () => smokeRootRoute,
  }),
  CheckoutSuccessRoute: (CheckoutSuccessRouteImport as unknown as SmokeRouteModule).update({
    id: "/checkout/success",
    path: "/checkout/success",
    getParentRoute: () => smokeRootRoute,
  }),
  CheckoutCancelRoute: (CheckoutCancelRouteImport as unknown as SmokeRouteModule).update({
    id: "/checkout/cancel",
    path: "/checkout/cancel",
    getParentRoute: () => smokeRootRoute,
  }),
} satisfies Record<string, AnyRoute>);

function renderRoute(path: string, route: SmokeRouteModule) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree: smokeRouteTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient },
  });

  const Page = route.options?.component;
  assert.ok(Page, `Missing route component for ${path}`);

  return renderToString(
    <RouterContextProvider router={router}>
      <QueryClientProvider client={queryClient}>
        <ModalsProvider>
          <Page />
        </ModalsProvider>
      </QueryClientProvider>
    </RouterContextProvider>,
  );
}

for (const { path, route } of ROUTES) {
  const html = renderRoute(path, route);
  assert.ok(html.length > 0, `Expected ${path} to render non-empty HTML`);
  console.log(`Rendered ${path}`);
}

console.log(`Smoke-tested ${ROUTES.length} public routes`);
