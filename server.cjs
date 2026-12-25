const { createServer } = require("node:http");
const next = require("next");

async function main() {
  const port = Number(process.env.PORT || 3000);
  const app = next({ dev: process.argv.includes("--dev") });

  await app.prepare();
  const handleNext = app.getRequestHandler();
  let ready = true;

  const server = createServer((req, res) => {
    if (req.url === "/healthz") {
      res.writeHead(ready ? 200 : 503);
      res.end(ready ? "ready" : "stopping");
      return;
    }

    handleNext(req, res);
  });

  server.listen(port, () => {
    console.log(`Server ready on http://localhost:${port}`);
  });

  function shutdown() {
    ready = false;
    server.close((error) => {
      if (error) console.error(error);
      process.exit(error ? 1 : 0);
    });
  }

  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
}

main().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
