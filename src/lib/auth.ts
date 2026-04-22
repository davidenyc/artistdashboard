import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/lib/env";

const SESSION_COOKIE = "sixdsix-admin-session";

const createSignature = (value: string) =>
  createHmac("sha256", env.sessionSecret).update(value).digest("hex");

const sessionValue = () => `${env.adminEmail}:${createSignature(env.adminEmail)}`;

export const createSession = async () => {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, sessionValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
};

export const destroySession = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
};

export const isAuthenticated = async () => {
  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE)?.value;

  if (!value) {
    return false;
  }

  const expected = sessionValue();
  const left = Buffer.from(value);
  const right = Buffer.from(expected);

  return left.length === right.length && timingSafeEqual(left, right);
};

export const requireAdminSession = async () => {
  if (!(await isAuthenticated())) {
    redirect("/login");
  }
};

export const validateCredentials = ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => email === env.adminEmail && password === env.adminPassword;
