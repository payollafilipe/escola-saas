// Recebe o alerta de push com assunto/resumo e abre a caixa de avisos. Não guarda cache nem dados offline.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let payload = {};
  if (e.data) {
    try {
      payload = e.data.json();
    } catch (_) {
      payload = { body: e.data.text() };
    }
  }

  const sigla = payload.sigla ? String(payload.sigla).toUpperCase() : "";
  const title = payload.title || (sigla ? `Novo aviso · ${sigla}` : "Novo aviso · Intranet Escolar");
  const body = payload.body || "Toque para abrir a caixa de avisos.";
  const tag = payload.tag || (payload.escola_id ? `aviso-${payload.escola_id}` : "aviso-intranet");
  const url = payload.url || "/avisos/";
  const icon = payload.icon || "/apple-touch-icon.png";
  const badge = payload.badge || "/favicon-96x96.png";

  e.waitUntil(self.registration.showNotification(title, {
    body,
    icon,
    badge,
    tag,
    renotify: true,
    data: { url }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const rawUrl = (e.notification.data && e.notification.data.url) || "/avisos/";
  const targetUrl = new URL(rawUrl, self.location.origin).href;

  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(lista => {
    for (const c of lista) {
      if ((c.url === targetUrl || c.url.includes(rawUrl)) && "focus" in c) return c.focus();
    }
    return self.clients.openWindow(targetUrl);
  }));
});
