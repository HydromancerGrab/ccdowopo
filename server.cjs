const { createServer } = require("node:http");
const { spawn } = require("node:child_process");
const { join } = require("node:path");
const next = require("next");

async function main() {
  const app = next({ dev: process.argv.includes("--dev") });
  await app.prepare();

  const worker = spawn(process.execPath, [join(__dirname, "worker.cjs")], {
    stdio: "inherit",
  });

  const server = createServer(app.getRequestHandler());
  server.listen(process.env.PORT || 3000);

  let stopping = false;
  worker.on("exit", (code) => {
    if (!stopping) {
      console.error(`Worker exited unexpectedly (code ${code})`);
      server.close(() => process.exit(1));
    }
  });

  function shutdown() {
    stopping = true;
    worker.kill("SIGTERM");
    server.close();
  }

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
