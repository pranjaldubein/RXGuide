/**
 * dev-wrapper.js
 *
 * Binds TCP port 8000 immediately (satisfying the Replit health check),
 * then starts Expo Metro bundler on port 8001.
 * Once Metro is ready (after ~20s), proxies all traffic to Metro.
 * Before Metro is ready, returns a "Starting..." page.
 */

const http = require("http");
const net = require("net");
const { spawn } = require("child_process");

const PORT = 8000;
const EXPO_PORT = 8001;

let expoReady = false;

function proxyRequest(req, res) {
  if (!expoReady) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      `<!DOCTYPE html><html><head><title>RxGuide</title>
<style>body{font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#1B4332;color:#fff;}
.card{text-align:center;padding:40px;border-radius:12px;background:rgba(255,255,255,0.1);}
h1{margin:0 0 12px;font-size:28px;}p{margin:0;opacity:.8;}</style></head>
<body><div class="card"><h1>RxGuide</h1><p>Starting Expo dev server\u2026</p></div></body></html>`
    );
    return;
  }

  const options = {
    hostname: "127.0.0.1",
    port: EXPO_PORT,
    path: req.url,
    method: req.method,
    headers: { ...req.headers, host: `localhost:${EXPO_PORT}` },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on("error", () => {
    if (!res.headersSent) {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(`<!DOCTYPE html><html><body><p>Loading\u2026</p></body></html>`);
    }
  });

  req.pipe(proxyReq, { end: true });
}

function proxyWebSocket(req, socket, head) {
  if (!expoReady) { socket.destroy(); return; }
  const conn = net.connect(EXPO_PORT, "127.0.0.1", () => {
    const raw =
      `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n` +
      Object.entries(req.headers)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\r\n") +
      "\r\n\r\n";
    conn.write(raw);
    if (head && head.length) conn.write(head);
    conn.pipe(socket, { end: true });
    socket.pipe(conn, { end: true });
  });
  conn.on("error", () => socket.destroy());
  socket.on("error", () => conn.destroy());
}

const server = http.createServer(proxyRequest);
server.on("upgrade", proxyWebSocket);

server.listen(PORT, "0.0.0.0", () => {
  console.log(`[dev-wrapper] Listening on 0.0.0.0:${PORT} → Expo on :${EXPO_PORT}`);
  startExpo();
});

function startExpo() {
  const env = {
    ...process.env,
    PORT: String(EXPO_PORT),
    EXPO_PUBLIC_DOMAIN: process.env.REPLIT_DEV_DOMAIN || "",
    EXPO_PUBLIC_REPL_ID: process.env.REPL_ID || "",
    REACT_NATIVE_PACKAGER_HOSTNAME: process.env.REPLIT_DEV_DOMAIN || "",
  };

  const expo = spawn(
    "pnpm",
    ["exec", "expo", "start", "--port", String(EXPO_PORT)],
    { env, stdio: "inherit", cwd: process.cwd() }
  );

  // Mark ready after 25s (Metro startup time)
  setTimeout(() => {
    expoReady = true;
    console.log(`[dev-wrapper] Expo ready — proxying :${PORT} → :${EXPO_PORT}`);
  }, 25000);

  expo.on("exit", (code) => {
    console.log(`[dev-wrapper] Expo exited with code ${code}`);
    process.exit(code ?? 1);
  });
}
