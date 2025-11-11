// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Handle __dirname in ES module scope
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files (like images) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Example route
app.get("/", (req, res) => {
  res.send(`
    <h1>Solomon Taye Profile</h1>
    <img src="/SOLINTR.png" alt="Solomon Taye" class="profile" />
  `);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
