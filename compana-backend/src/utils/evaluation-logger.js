const fs = require("fs");
const path = require("path");

const LOG_DIRECTORY = path.join(__dirname, "../../logs");
const LOG_FILE_PATH = path.join(LOG_DIRECTORY, "evaluation-log.jsonl");

function ensureLogDirectory() {
  if (!fs.existsSync(LOG_DIRECTORY)) {
    fs.mkdirSync(LOG_DIRECTORY, { recursive: true });
  }
}

function buildLogEntry({ story, signals, state, output, source = "analyze" }) {
  return {
    timestamp: new Date().toISOString(),
    source,
    story,
    signals,
    state,
    output,
  };
}

function writeLogEntry(entry) {
  ensureLogDirectory();
  fs.appendFileSync(LOG_FILE_PATH, `${JSON.stringify(entry)}\n`, "utf8");
}

function logEvaluation(payload) {
  const entry = buildLogEntry(payload);

  try {
    console.log("[compana:evaluation]", JSON.stringify(entry));
    writeLogEntry(entry);
  } catch (error) {
    console.error("[compana:evaluation:error]", error.message);
  }
}

module.exports = {
  LOG_FILE_PATH,
  buildLogEntry,
  writeLogEntry,
  logEvaluation,
};
