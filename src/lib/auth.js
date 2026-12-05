const SESSION_CACHE_KEY = "mv_session_cache";
let sessionCache = readSessionCache();

function readSessionCache() {
  try {
    const value = sessionStorage.getItem(SESSION_CACHE_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeSessionCache(session) {
  sessionCache = session;
  try {
    if (session) sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(session));
    else sessionStorage.removeItem(SESSION_CACHE_KEY);
  } catch {
    // Cache is only an optimization; the session cookie remains authoritative.
  }
}

export function getSession() {
  return sessionCache;
}

export async function isLoggedIn() {
  return Boolean(await refreshSession());
}

export async function refreshSession() {
  const response = await fetch("/api/auth/session", {
    method: "GET",
    credentials: "same-origin",
    headers: { Accept: "application/json" },
  });

  if (response.status === 401) {
    writeSessionCache(null);
    return null;
  }

  const data = await readResponse(response);
  writeSessionCache(data.user);
  return sessionCache;
}

export async function login(email, password) {
  const data = await sendAuthRequest("/api/auth/login", { email, password });
  writeSessionCache(data.user);
  return sessionCache;
}

export async function register(name, email, password, registrationCode) {
  const data = await sendAuthRequest("/api/auth/register", {
    name,
    email,
    password,
    registrationCode,
  });
  writeSessionCache(data.user);
  return sessionCache;
}

export async function logout() {
  await sendAuthRequest("/api/auth/logout");
  writeSessionCache(null);
}

async function sendAuthRequest(url, body) {
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Server tidak dapat dijangkau. Pastikan aplikasi aktif, lalu coba lagi.");
    }
    throw error;
  }
  return readResponse(response);
}

async function readResponse(response) {
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Respons autentikasi server tidak valid.");
  }

  if (!response.ok) {
    throw new Error(data.error || "Permintaan autentikasi gagal.");
  }
  return data;
}
