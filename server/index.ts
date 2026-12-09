import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  const staticPath = path.resolve(__dirname, "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const usesConfiguredPort = Boolean(process.env.PORT);
  let port = Number(process.env.PORT || 3000);

  const listen = () => {
    server.once("error", (error: NodeJS.ErrnoException) => {
      if (!usesConfiguredPort && error.code === "EADDRINUSE" && port < 65535) {
        port += 1;
        listen();
        return;
      }

      console.error(`Unable to start server on port ${port}:`, error);
      process.exitCode = 1;
    });

    server.listen(port, () => {
      console.log(`Server running on http://localhost:${port}/`);
    });
  };

  listen();
}

startServer().catch(console.error);
