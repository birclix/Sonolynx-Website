import { createServerFn } from "@tanstack/react-start";

type SchedulingInput = {
  name: string;
  email: string;
  org: string;
  role: string;
};

const DEFAULT_FALLBACK_URL = "https://calendly.com/moosabricklix/30min";

function buildFallbackUrl(data: SchedulingInput) {
  const base = process.env.CALENDLY_FALLBACK_URL || DEFAULT_FALLBACK_URL;
  return `${base}?name=${encodeURIComponent(data.name)}&email=${encodeURIComponent(data.email)}&a1=${encodeURIComponent(
    data.org,
  )}&a2=${encodeURIComponent(data.role)}`;
}

export const getSchedulingLink = createServerFn({ method: "POST" })
  .inputValidator((input: SchedulingInput) => input)
  .handler(async ({ data }): Promise<{ url: string }> => {
    console.warn("Calendly Dynamic Booking integration is missing.");
    // TODO: Connect this to Calendly API
    // 1. Get CALENDLY_PAT from environment variables
    // 2. Fetch authenticated user details from https://api.calendly.com/users/me
    // 3. Fetch active event types via user URI
    // 4. Return dynamic scheduling URL
    throw new Error("Calendly Integration Missing: Please configure your CALENDLY_PAT and implement active event fetching.");
  });
