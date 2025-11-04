import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch("https://api.freedomgpt.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer fgpt-16233c41-2c4c-4475-b44a-529fe3fa2d8e",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "freedomgpt",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Proxy error" });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, () => console.log("FreedomGPT proxy running on port", port));
