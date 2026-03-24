const app = require("./app");

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Compana backend listening on port ${PORT}`);
});

// Future extension:
// Move server bootstrapping into a separate startup layer if you add external services.
