// Minimal health check test - just a plain HTTP server on $PORT
const http = require("http");
const PORT = parseInt(process.env.PORT || "25367", 10);

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<!DOCTYPE html><html><body><p>RxGuide Mobile - Health Check OK</p></body></html>");
});

// Bind to IPv4
server.listen(PORT, "0.0.0.0", () => {
  console.log(`[health-test] HTTP server on 0.0.0.0:${PORT}`);
});
