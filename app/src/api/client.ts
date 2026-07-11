import { API_URL } from "./config";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

let authToken: string | null = null;
export function setAuthToken(token: string | null) {
  authToken = token;
}

async function request<T>(path: string, init?: RequestInit & { form?: FormData }): Promise<T> {
  const headers: Record<string, string> = {
    // Lets this API run behind localtunnel (loca.lt) during development
    // without the tunnel's anti-abuse interstitial page swallowing requests.
    "bypass-tunnel-reminder": "true",
    ...(init?.headers as Record<string, string>),
  };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  let body = init?.body;
  if (init?.form) {
    body = init.form;
  } else if (body && typeof body !== "string") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  } else if (body) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_URL}${path}`, { ...init, headers, body });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = data?.error ? JSON.stringify(data.error) : res.statusText;
    throw new ApiError(res.status, message);
  }
  return data as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) => request<T>(path, { method: "POST", body: body as BodyInit }),
  postForm: <T>(path: string, form: FormData) => request<T>(path, { method: "POST", form }),
};
