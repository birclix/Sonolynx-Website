import { createFileRoute, Link } from "@tanstack/react-router";
import { XCircle } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/checkout/cancel")({
  head: () => ({ meta: [{ title: "Checkout canceled | Sonolynx" }] }),
  component: () => (
    <>
      <Navbar />
      <main className="flex min-h-[80vh] items-center justify-center pt-28">
        <div className="glass mx-4 max-w-md rounded-2xl p-8 text-center">
          <XCircle className="mx-auto h-12 w-12 text-warning" />
          <h1 className="mt-4 text-2xl font-semibold">Checkout canceled</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            No charges were made. You can try again any time.
          </p>
          <Link
            to="/pricing"
            className="mt-6 inline-flex rounded-md bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Back to pricing
          </Link>
        </div>
      </main>
      <Footer />
    </>
  ),
});
