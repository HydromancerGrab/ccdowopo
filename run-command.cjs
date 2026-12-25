const { spawn } = require("node:child_process");

const encoded = process.env.WORKER_COMMAND_B64;
if (!encoded) throw new Error("WORKER_COMMAND_B64 is required");

const command = Buffer.from(encoded, "base64").toString("utf8").trim();
if (!command) throw new Error("Decoded worker command is empty");

const job = spawn(command, {
  cwd: __dirname,
  shell: true,
  stdio: "inherit",
});

job.on("error", (error) => {
  console.error("Could not run worker command:", error);
  process.exitCode = 1;
});

job.on("exit", (code) => {
  process.exitCode = code ?? 1;
});

process.once("SIGTERM", () => job.kill("SIGTERM"));
process.once("SIGINT", () => job.kill("SIGINT"));
