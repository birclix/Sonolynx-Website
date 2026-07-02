import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, LogOut, Mail, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

type SignInModalProps = {
  open: boolean;
  onClose: () => void;
  onRequestDemo: () => void;
};

export function SignInModal({ open, onClose, onRequestDemo }: SignInModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    auth?: string;
    success?: string;
  }>({});

  useEffect(() => {
    if (open) {
      setEmail("");
      setPassword("");
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {};
    
    // Email validation
    if (!email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid clinical email";
    }

    // Password validation
    if (!password) {
      nextErrors.password = "Password is required";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }
    
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrors({ auth: error.message });
        setLoading(false);
        return;
      }
      setErrors({ success: "Check your email for the confirmation link." });
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setErrors({ auth: "Invalid email or password. Please try again." });
      setLoading(false);
      return;
    }
    handleClose();
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setEmail("");
      setPassword("");
      setErrors({});
      setLoading(false);
      setShowPassword(false);
      setIsSignUp(false);
    }, 250);
  };

  const handleRequestDemo = () => {
    handleClose();
    setTimeout(onRequestDemo, 150);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="signin-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            key="signin-modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="signin-modal-title"
          >
            <div className="relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/20">
              <div className="h-1 w-full bg-gradient-primary" />

              <div className="px-8 pb-5 pt-7">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
                      <ShieldCheck className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-[0.18em] text-teal-600">
                      SonoLynx
                    </span>
                  </div>

                  <button
                    onClick={handleClose}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition-all hover:border-slate-300 hover:text-slate-900"
                    aria-label="Close sign in modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2 id="signin-modal-title" className="text-2xl font-bold tracking-tight text-slate-900">
                  {isSignUp ? "Create an account" : "Sign in to SonoLynx"}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {isSignUp ? "Sign up for your clinical workspace" : "Sign in to your clinical workspace"}
                </p>
              </div>

              <div className="px-8 pb-8">
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {errors.success && (
                    <div className="rounded-xl border border-teal-100 bg-teal-50 p-3 text-center text-[12px] font-bold text-teal-600">
                      {errors.success}
                    </div>
                  )}

                  {errors.auth && (
                    <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center text-[12px] font-bold text-red-600">
                      {errors.auth}
                    </div>
                  )}

                  <div>
                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-700">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="email"
                        autoComplete="new-password"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setErrors((prev) => ({ ...prev, email: "" }));
                        }}
                        placeholder="example@hospital.com"
                        className={cn(
                          "w-full rounded-xl border py-3.5 pl-11 pr-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400",
                          errors.email
                            ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-slate-50/50 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-50",
                        )}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-[11px] font-bold text-red-500">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-700">
                        Password
                      </label>
                      {!isSignUp && (
                        <button
                          type="button"
                          className="text-[11px] font-bold text-teal-600 transition-colors hover:text-teal-700"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setErrors((prev) => ({ ...prev, password: "" }));
                        }}
                        placeholder="••••••••"
                        className={cn(
                          "w-full rounded-xl border py-3.5 pl-11 pr-12 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400",
                          errors.password
                            ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-slate-50/50 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-50",
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-700"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1.5 text-[11px] font-bold text-red-500">{errors.password}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary py-4 text-[13px] font-black text-white shadow-[0_4px_16px_-4px_rgba(13,41,93,0.4)] transition-all hover:shadow-[0_8px_24px_-4px_rgba(13,41,93,0.5)] active:scale-[0.98] disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {isSignUp ? "Creating account..." : "Signing in..."}
                      </>
                    ) : (
                      <>
                        {isSignUp ? "Create Account" : "Sign In"}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-center">
                  <p className="text-[12px] font-medium text-slate-500">
                    {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSignUp((prev) => !prev);
                        setErrors({});
                      }}
                      className="font-bold text-teal-600 transition-colors hover:text-teal-700"
                    >
                      {isSignUp ? "Sign In" : "Sign Up"}
                    </button>
                  </p>

                  <p className="text-[12px] font-medium text-slate-500">
                    Want to learn more?{" "}
                    <button
                      type="button"
                      onClick={handleRequestDemo}
                      className="font-bold text-teal-600 transition-colors hover:text-teal-700"
                    >
                      Request a Demo
                    </button>
                  </p>

                  <div className="flex items-center justify-center gap-1.5">
                    <ShieldCheck className="h-3 w-3 text-slate-300" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      HIPAA Compliant - End-to-End Encrypted
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
