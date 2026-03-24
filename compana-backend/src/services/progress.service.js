const progressStore = require("../data/progress-store");

function normalizeStatus(status) {
  return String(status || "").trim().toLowerCase();
}

function formatStatus(status) {
  const normalizedStatus = normalizeStatus(status);

  if (normalizedStatus === "not started") {
    return "Not started";
  }

  if (normalizedStatus === "trying") {
    return "Trying";
  }

  return "Done";
}

function saveProgress(input) {
  const timestamp = new Date().toISOString();
  const progress = {
    actionId: String(input.actionId).trim(),
    status: formatStatus(input.status),
    updatedAt: timestamp,
  };

  progressStore.items[progress.actionId] = progress;

  return progressStore.items[progress.actionId];
}

// Future extension:
// Replace the in-memory store with a database or cache-backed repository.

module.exports = {
  saveProgress,
};
