import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "admin_session";
const SALT = "homepage-admin-v1";

function getAdminHash(): string {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return "";
  }
  return createHash("sha256").update(SALT + password).digest("hex");
}

export function getAdminToken(): string {
  return getAdminHash();
}

export async function isAdmin(): Promise<boolean> {
  const token = getAdminToken();
  if (!token) return false;
  const cookieStore = await cookies();
  const cookie = cookieStore.get(COOKIE_NAME)?.value;
  if (!cookie || cookie.length !== token.length) return false;
  try {
    return timingSafeEqual(Buffer.from(cookie, "utf8"), Buffer.from(token, "utf8"));
  } catch {
    return false;
  }
}

export function getCookieName(): string {
  return COOKIE_NAME;
}
