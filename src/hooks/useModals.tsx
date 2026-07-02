import { createContext, useContext, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type ModalsContextType = {
  demoOpen: boolean;
  signInOpen: boolean;
  session: Session | null;
  openDemo: () => void;
  closeDemo: () => void;
  openSignIn: () => void;
  closeSignIn: () => void;
};

const ModalsContext = createContext<ModalsContextType | null>(null);

export function ModalsProvider({ children }: { children: React.ReactNode }) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [intent, setIntent] = useState<"demo" | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession && intent === "demo") {
        setSignInOpen(false);
        setDemoOpen(true);
        setIntent(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [intent]);

  return (
    <ModalsContext.Provider
      value={{
        demoOpen,
        signInOpen,
        session,
        openDemo: () => {
          if (!session) {
            setIntent("demo");
            setDemoOpen(false);
            setSignInOpen(true);
            return;
          }
          setSignInOpen(false);
          setDemoOpen(true);
        },
        closeDemo: () => setDemoOpen(false),
        openSignIn: () => {
          setDemoOpen(false);
          setSignInOpen(true);
        },
        closeSignIn: () => setSignInOpen(false),
      }}
    >
      {children}
    </ModalsContext.Provider>
  );
}

export function useModals() {
  const context = useContext(ModalsContext);
  if (!context) {
    throw new Error("useModals must be used within ModalsProvider");
  }
  return context;
}
