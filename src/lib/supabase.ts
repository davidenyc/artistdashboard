import { createBrowserClient, createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { env, hasSupabaseConfig } from "@/lib/env";

const assertSupabaseConfig = () => {
  if (!hasSupabaseConfig) {
    throw new Error(
      "Missing Supabase configuration. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, and SUPABASE_STORAGE_BUCKET.",
    );
  }
};

export const createSupabaseBrowserClient = () => {
  assertSupabaseConfig();

  return createBrowserClient(env.supabaseUrl!, env.supabasePublishableKey!);
};

export const createSupabaseServerClient = async () => {
  assertSupabaseConfig();
  const cookieStore = await cookies();

  return createServerClient(env.supabaseUrl!, env.supabasePublishableKey!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Server Components can read but not always write cookies.
        }
      },
    },
  });
};

export const createSupabaseAdminClient = () => {
  assertSupabaseConfig();

  return createClient(env.supabaseUrl!, env.supabaseServiceRoleKey!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};
