const express = require("express");
const cors = require("cors");
// No need for ElevenLabsClient import anymore

const app = express();
app.use(cors()); // Allow React (localhost:3000) to hit this
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ test: "ok" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(
    `📡 Signed URL endpoint: http://localhost:${PORT}/api/signed-url`,
  );
});
