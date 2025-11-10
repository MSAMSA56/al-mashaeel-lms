export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "نظام المشاعل التعليمي";

export const APP_LOGO = import.meta.env.VITE_APP_LOGO || "https://placehold.co/128x128/E1E7EF/1F2937?text=App";

// Application constants
export const WHATSAPP_NUMBER = "0566079856";

// Role types
export const ROLES = {
  STUDENT: "student",
  TEACHER: "teacher",
  ADMIN: "admin",
  DIRECTOR: "director",
} as const;

// Role labels
export const ROLE_LABELS: Record<string, string> = {
  [ROLES.STUDENT]: "طالب",
  [ROLES.TEACHER]: "معلم",
  [ROLES.ADMIN]: "إدارة",
  [ROLES.DIRECTOR]: "مدير",
};

// Colors for roles
export const ROLE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  [ROLES.STUDENT]: {
    bg: "bg-blue-500",
    text: "text-blue-600",
    border: "border-blue-500",
  },
  [ROLES.TEACHER]: {
    bg: "bg-orange-500",
    text: "text-orange-600",
    border: "border-orange-500",
  },
  [ROLES.ADMIN]: {
    bg: "bg-red-500",
    text: "text-red-600",
    border: "border-red-500",
  },
  [ROLES.DIRECTOR]: {
    bg: "bg-yellow-500",
    text: "text-yellow-600",
    border: "border-yellow-500",
  },
}

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
