import { PROJECT_ID, PUBLIC_ANON_KEY } from "../../utils/supabase/info";

const base = `https://${PROJECT_ID}.supabase.co/functions/v1`;

if (!PROJECT_ID || !PUBLIC_ANON_KEY) {
  // eslint-disable-next-line no-console
  console.warn("Missing Supabase env vars: VITE_SUPABASE_PROJECT_ID or VITE_SUPABASE_PUBLIC_ANON_KEY");
} 

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${PUBLIC_ANON_KEY}`,
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  try {
    return JSON.parse(text || "null");
  } catch (e) {
    return text;
  }
}

export const api = {
  get: (path: string) => request(path, { method: "GET" }),
  post: (path: string, body: any) => request(path, { method: "POST", body: JSON.stringify(body) }),
  del: (path: string) => request(path, { method: "DELETE" }),
};
