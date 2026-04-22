const truthy = new Set(["1", "true", "yes"]);

export const env = {
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@6dsix.com",
  adminPassword: process.env.ADMIN_PASSWORD ?? "changeme",
  sessionSecret: process.env.SESSION_SECRET ?? "local-demo-secret",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  demoMode: truthy.has((process.env.DEMO_MODE ?? "true").toLowerCase()),
};

export const hasSupabaseConfig = Boolean(env.supabaseUrl && env.supabaseAnonKey);
