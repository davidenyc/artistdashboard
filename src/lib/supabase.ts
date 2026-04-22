import { createClient } from "@supabase/supabase-js";
import { env, hasSupabaseConfig } from "@/lib/env";

export const getSupabaseBrowserClient = () => {
  if (!hasSupabaseConfig) {
    return null;
  }

  return createClient(env.supabaseUrl!, env.supabaseAnonKey!);
};
