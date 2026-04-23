import { redirect } from "next/navigation";
import { env, hasSupabaseConfig } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase";

export const signInAdmin = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  if (env.demoMode) {
    return {
      data: { user: { email: env.adminEmail } },
      error: null,
    };
  }

  const supabase = await createSupabaseServerClient();
  return supabase.auth.signInWithPassword({ email, password });
};

export const signOutAdmin = async () => {
  if (env.demoMode) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
};

export const getCurrentAdminUser = async () => {
  if (env.demoMode || !hasSupabaseConfig) {
    return {
      id: "demo-admin",
      email: env.adminEmail,
    };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.email?.toLowerCase() !== env.adminEmail.toLowerCase()) {
    return null;
  }

  return user;
};

export const isAuthenticated = async () => Boolean(await getCurrentAdminUser());

export const requireAdminSession = async () => {
  if (!(await getCurrentAdminUser())) {
    redirect("/login");
  }
};
