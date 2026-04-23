export const env = {
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@6dsix.com",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabasePublishableKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  storageBucket: process.env.SUPABASE_STORAGE_BUCKET ?? "song-assets",
  demoMode: process.env.DEMO_MODE === "true",
};

export const hasSupabaseConfig = Boolean(
  env.supabaseUrl && env.supabasePublishableKey && env.supabaseServiceRoleKey,
);
