const { createServer } = require("node:http");
const next = require("next");

async function main() {
  const app = next({ dev: process.argv.includes("--dev") });
  await app.prepare();

  // Your server startup logic goes here, before requests are accepted.
  console.log("Starting server logic");

  createServer(app.getRequestHandler()).listen(
    process.env.PORT || 3000
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
