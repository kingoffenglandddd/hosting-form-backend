const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔒 YOUR DISCORD WEBHOOK
const WEBHOOK_URL = "PASTE_YOUR_WEBHOOK_HERE";

app.post("/submit", async (req, res) => {
  const { roblox, discordUser, discordID, type } = req.body;

  if (!roblox || !discordUser || !discordID || !type) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const payload = {
    username: "Hosting Applications Bot",
    embeds: [{
      title: "📩 New Hosting Application",
      color: 0x5865F2,
      fields: [
        { name: "🎮 Roblox Username", value: roblox, inline: true },
        { name: "💬 Discord Username", value: discordUser, inline: true },
        { name: "🆔 Discord ID", value: discordID, inline: true },
        { name: "📦 Type", value: type, inline: true }
      ],
      footer: {
        text: "Hosting System • Application Received"
      },
      timestamp: new Date()
    }]
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return res.status(500).json({ error: "Discord error" });
    }

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});