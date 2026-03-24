const express = require("express");
const cors = require("cors");

const routes = require("./routes");
const notFoundMiddleware = require("./middleware/not-found");
const errorHandlerMiddleware = require("./middleware/error-handler");

const app = express();

// Allow the frontend prototype to call this service locally.
app.use(cors());

// Parse incoming JSON request bodies.
app.use(express.json());

// Future extension:
// Add request logging, auth, and rate limiting here when the prototype grows.

app.use("/api", routes);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

module.exports = app;
