import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/checkout/success")({
  head: () => ({ meta: [{ title: "Welcome to Sonolynx" }] }),
  component: SuccessPage,
});

function SuccessPage() {
  useEffect(() => {
    // Automatically redirect after 2 seconds so they can see the success message
    const timer = setTimeout(() => {
      window.location.href = "https://app.sonolynx.com/login";
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex min-h-[80vh] items-center justify-center pt-28">
        <div className="glass mx-4 max-w-md rounded-2xl p-10 text-center shadow-2xl border border-white/20">
          <div className="relative mx-auto h-20 w-20 mb-6">
            <CheckCircle2 className="absolute inset-0 h-20 w-20 text-teal-500 animate-in zoom-in duration-500" />
            <div className="absolute inset-0 h-20 w-20 rounded-full border-4 border-teal-500/20 border-t-teal-500 animate-spin" />
          </div>
          
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Purchase Successful</h1>
          <p className="mt-4 text-[15px] text-slate-500 font-medium leading-relaxed">
            Your subscription is now active. We are redirecting you to the Sonolynx workspace...
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href="https://app.sonolynx.com/login"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-8 py-4 text-sm font-black text-white shadow-xl shadow-teal-500/20 hover:shadow-teal-500/30 transition-all active:scale-95 uppercase tracking-widest"
            >
              Go to Login Now
            </a>
            
            <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">
              <Loader2 className="h-3 w-3 animate-spin" />
              Redirecting in a moment
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
