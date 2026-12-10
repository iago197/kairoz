// Kairoz · servidor de avisos do casal (Cloudflare Worker)
// Recebe um pedido do app (com o token de login de quem envia), confere se as
// duas pessoas formam um casal no Firestore e manda o push pelo Firebase (FCM).
// A chave da conta de serviço fica no segredo FIREBASE_SA e nunca sai daqui.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlStr = s => b64url(new TextEncoder().encode(s));
const fromB64url = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));

let jwks = null, jwksAt = 0, gTok = null, gTokExp = 0;

async function verifyIdToken(token, projectId) {
  const [h, p, s] = token.split(".");
  if (!s) throw new Error("token");
  const head = JSON.parse(new TextDecoder().decode(fromB64url(h)));
  const body = JSON.parse(new TextDecoder().decode(fromB64url(p)));
  const now = Math.floor(Date.now() / 1000);
  if (body.aud !== projectId || body.iss !== "https://securetoken.google.com/" + projectId || body.exp < now || !body.sub) throw new Error("claims");
  if (!jwks || Date.now() - jwksAt > 3600e3) {
    const r = await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com");
    jwks = (await r.json()).keys; jwksAt = Date.now();
  }
  const jwk = jwks.find(k => k.kid === head.kid);
  if (!jwk) throw new Error("kid");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, fromB64url(s), new TextEncoder().encode(h + "." + p));
  if (!ok) throw new Error("sig");
  return body.sub;
}

async function googleToken(sa) {
  if (gTok && Date.now() < gTokExp - 60e3) return gTok;
  const now = Math.floor(Date.now() / 1000);
  const claim = { iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 };
  const unsigned = b64urlStr(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64urlStr(JSON.stringify(claim));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=" + unsigned + "." + b64url(sig),
  });
  const d = await r.json();
  if (!d.access_token) throw new Error("google token");
  gTok = d.access_token; gTokExp = Date.now() + d.expires_in * 1000;
  return gTok;
}

async function getDoc(projectId, tok, path) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${path}`, { headers: { Authorization: "Bearer " + tok } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("firestore " + r.status);
  return (await r.json()).fields || {};
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    if (req.method === "GET" && url.pathname === "/") return json({ ok: true, app: "kairoz-push" });
    if (req.method !== "POST" || url.pathname !== "/notify") return json({ erro: "rota" }, 404);
    const projectId = env.PROJECT_ID;
    let from;
    try { from = await verifyIdToken((req.headers.get("Authorization") || "").replace(/^Bearer /, ""), projectId); }
    catch (e) { return json({ erro: "login" }, 401); }
    let b;
    try { b = await req.json(); } catch (e) { return json({ erro: "corpo" }, 400); }
    const to = String(b.to || ""), titulo = String(b.titulo || "Kairoz").slice(0, 80), corpo = String(b.corpo || "").slice(0, 200), tipo = String(b.tipo || "").slice(0, 20);
    if (!to || to === from) return json({ erro: "destino" }, 400);
    try {
      const sa = JSON.parse(env.FIREBASE_SA);
      const tok = await googleToken(sa);
      const eu = await getDoc(projectId, tok, "users/" + from);
      const cid = eu && eu.casal && eu.casal.stringValue;
      if (!cid) return json({ erro: "sem casal" }, 403);
      const casal = await getDoc(projectId, tok, "casais/" + cid);
      const membros = ((casal && casal.membros && casal.membros.arrayValue.values) || []).map(v => v.stringValue);
      if (!membros.includes(from) || !membros.includes(to)) return json({ erro: "não é o par" }, 403);
      const ele = await getDoc(projectId, tok, "users/" + to);
      const fcm = ele && ele.fcm && ele.fcm.stringValue;
      if (!fcm) return json({ ok: false, motivo: "sem aparelho" });
      const r = await fetch(`https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`, {
        method: "POST", headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" },
        body: JSON.stringify({ message: { token: fcm, notification: { title: titulo, body: corpo }, data: { tipo }, android: { priority: "HIGH", notification: { channel_id: "casal", icon: "ic_stat_kairoz", color: "#d36bff" } } } }),
      });
      return json({ ok: r.ok }, r.ok ? 200 : 502);
    } catch (e) {
      return json({ erro: "servidor" }, 500);
    }
  },
};
