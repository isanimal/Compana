function getHealthStatus() {
  return {
    status: "ok",
    service: "compana-backend",
    timestamp: new Date().toISOString(),
  };
}

module.exports = {
  getHealthStatus,
};
