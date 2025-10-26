import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

const target = process.env.PG_PROXY_TARGET;
if (!target) {
  console.error("❌ Variável PG_PROXY_TARGET não definida!");
  process.exit(1);
}

console.log("🔁 Iniciando proxy para:", target);

app.use(
  "/",
  createProxyMiddleware({
    target,
    changeOrigin: true,
    secure: false,
    ws: true,
    logLevel: "debug",
  })
);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`✅ Proxy rodando em http://localhost:${PORT}`);
});
