
$commits = @(
    @{ files = ".gitignore", "package.json", "package-lock.json"; msg = "chore: initialize project with base dependencies and configuration" },
    @{ files = "tsconfig.json", "vite.config.ts", "components.json"; msg = "build: setup typescript and vite build pipeline" },
    @{ files = "eslint.config.js", ".prettierrc", ".prettierignore"; msg = "chore: enforce code quality with eslint and prettier" },
    @{ files = "wrangler.jsonc", ".env"; msg = "deploy: add cloudflare worker and environment scaffolding" },
    @{ files = "public/logo.png"; msg = "assets: add primary brand logo" },
    @{ files = "src/styles.css"; msg = "style: implement global design system and tailwind base" },
    @{ files = "src/components/ui/button.tsx", "src/components/ui/badge.tsx"; msg = "feat(ui): add core interactive components (button, badge)" },
    @{ files = "src/components/ui/card.tsx", "src/components/ui/separator.tsx"; msg = "feat(ui): add layout containers and dividers" },
    @{ files = "src/components/ui/dialog.tsx", "src/components/ui/alert-dialog.tsx"; msg = "feat(ui): implement modal and alert overlay systems" },
    @{ files = "src/components/ui/dropdown-menu.tsx", "src/components/ui/menubar.tsx"; msg = "feat(ui): add navigation and contextual menus" },
    @{ files = "src/components/ui/accordion.tsx", "src/components/ui/collapsible.tsx"; msg = "feat(ui): add expandable content primitives" },
    @{ files = "src/components/ui/input.tsx", "src/components/ui/textarea.tsx", "src/components/ui/checkbox.tsx"; msg = "feat(ui): add base form input elements" },
    @{ files = "src/components/ui/form.tsx", "src/components/ui/label.tsx"; msg = "feat(ui): setup reactive form architecture" },
    @{ files = "src/components/ui/select.tsx", "src/components/ui/popover.tsx"; msg = "feat(ui): implement advanced selection and popover systems" },
    @{ files = "src/components/ui/tabs.tsx", "src/components/ui/scroll-area.tsx"; msg = "feat(ui): add navigation tabs and custom scroll behaviors" },
    @{ files = "src/components/ui/skeleton.tsx", "src/components/ui/progress.tsx"; msg = "feat(ui): add loading states and progress indicators" },
    @{ files = "src/components/ui/table.tsx", "src/components/ui/sheet.tsx"; msg = "feat(ui): add data tables and side drawers" },
    @{ files = "src/components/ui/carousel.tsx", "src/components/ui/aspect-ratio.tsx"; msg = "feat(ui): implement media display components" },
    @{ files = "src/components/ui/avatar.tsx", "src/components/ui/tooltip.tsx"; msg = "feat(ui): add user identity and informational tooltips" },
    @{ files = "src/components/ui/sonner.tsx", "src/components/ui/alert.tsx"; msg = "feat(ui): setup toast notifications and inline alerts" },
    @{ files = "src/components/ui/Typewriter.tsx", "src/components/ui/MediaPlaceholder.tsx"; msg = "feat(ui): add specialized animation and placeholder components" },
    @{ files = "src/components/site/Logo.tsx", "src/components/site/SectionHeader.tsx"; msg = "feat(site): implement branded header and section typography" },
    @{ files = "src/components/site/Navbar.tsx"; msg = "feat(site): build responsive top navigation bar" },
    @{ files = "src/components/site/Footer.tsx"; msg = "feat(site): build comprehensive clinical platform footer" },
    @{ files = "src/components/site/Hero.tsx"; msg = "feat(site): implement landing page hero section with typewriter" },
    @{ files = "src/components/site/LandingSections.tsx", "src/components/site/LandingPageSections.tsx"; msg = "feat(site): compose main landing page modular sections" },
    @{ files = "src/components/site/Pricing.tsx"; msg = "feat(site): implement subscription plan comparison grid" },
    @{ files = "src/components/site/SignInModal.tsx", "src/components/site/RequestDemoModal.tsx"; msg = "feat(site): add authentication and lead generation overlays" },
    @{ files = "src/hooks/useModals.tsx", "src/hooks/use-mobile.tsx"; msg = "hook: implement global modal state and viewport detection" },
    @{ files = "src/lib/utils.ts", "src/lib/supabase.ts"; msg = "lib: add styling utilities and supabase client initialization" },
    @{ files = "src/lib/error-capture.ts", "src/lib/error-page.ts"; msg = "lib: implement robust SSR error handling and recovery" },
    @{ files = "src/lib/demo-data.ts", "src/lib/calendly.ts"; msg = "lib: add mockup datasets and external booking integration" },
    @{ files = "src/lib/pricing/plans.ts"; msg = "lib: centralize subscription tier definitions and pricing" },
    @{ files = "src/lib/subscription/schema.ts", "src/lib/subscription/feature-gates.ts"; msg = "lib: define billing data models and capability gates" },
    @{ files = "src/lib/subscription/api-placeholders.ts", "src/lib/subscription/mock-subscription.ts"; msg = "lib: implement mock billing api and state management" },
    @{ files = "src/routes/__root.tsx"; msg = "route: build application root layout and head metadata" },
    @{ files = "src/routes/index.tsx"; msg = "route: implement landing page entry point" },
    @{ files = "src/routes/pricing.tsx"; msg = "route: implement detailed pricing and comparison page" },
    @{ files = "src/routes/billing.tsx"; msg = "route: build subscription history and billing dashboard" },
    @{ files = "src/routes/account/subscription.tsx"; msg = "route: implement plan management workspace" },
    @{ files = "src/routes/checkout.success.tsx", "src/routes/checkout.cancel.tsx"; msg = "route: add payment flow feedback screens" },
    @{ files = "src/routes/privacy.tsx", "src/routes/terms.tsx"; msg = "route: add legal and compliance documentation pages" },
    @{ files = "src/router.tsx", "src/routeTree.gen.ts"; msg = "route: generate and initialize tanstack router tree" },
    @{ files = "src/server.ts", "src/start.ts"; msg = "feat: implement unified ssr entry point and server middleware" },
    @{ files = "server.js"; msg = "deploy: add node.js runtime shim for fly.io compatibility" },
    @{ files = "Dockerfile", ".dockerignore"; msg = "deploy: add docker orchestration for production environments" },
    @{ files = "fly.toml"; msg = "deploy: finalize fly.io application configuration" },
    @{ files = "PROJECT_STATUS_REPORT.md", "changelog.md"; msg = "docs: add project health report and development audit" },
    @{ files = "tests/routes-smoke.test.tsx"; msg = "test: add initial route health smoke tests" },
    @{ files = "README.md"; msg = "docs: finalize repository documentation and setup guide" }
)

foreach ($c in $commits) {
    foreach ($f in $c.files) {
        if (Test-Path $f) {
            git add $f
        }
    }
    git commit -m $c.msg
}

# Final push
git push -u origin main
