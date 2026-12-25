const { readdir } = require("node:fs/promises");
const { join } = require("node:path");

async function runJob() {
  const files = await readdir(join(__dirname, "public"));
  console.log(`Worker found ${files.length} public assets`);
}

runJob().catch(console.error);
const timer = setInterval(() => runJob().catch(console.error), 60_000);
process.once("SIGTERM", () => {
  clearInterval(timer);
  process.exit(0);
});
