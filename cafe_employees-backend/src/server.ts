import dotenv from "dotenv";
import router from "./routes/routes.ts";
import errorHandler from "./middleware/error-handler.ts";

const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());

// Use CORS
app.use(cors());

// Set up .env
dotenv.config();

// Routes
app.use("/", router);
const port = process.env.BACKEND_PORT;

// Middleware
app.use(errorHandler);

// Server running
app.listen(port, () => {
    console.log(`Server is running on http:localhost:${port}`)
});
