const { spawn } = require("node:child_process");
const { join } = require("node:path");

const runner = spawn(process.execPath, [join(__dirname, "run-command.cjs")], {
  stdio: "inherit",
});

runner.on("error", (error) => {
  console.error("Could not start command runner:", error);
  process.exitCode = 1;
});

runner.on("exit", (code) => {
  process.exitCode = code ?? 1;
});

process.once("SIGTERM", () => runner.kill("SIGTERM"));
process.once("SIGINT", () => runner.kill("SIGINT"));
