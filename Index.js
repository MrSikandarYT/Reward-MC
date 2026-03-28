// =======================
// REQUIRED PACKAGES
// =======================
const express = require("express");
const cors = require("cors");
const { Client, GatewayIntentBits } = require("discord.js");


// =======================
// CONFIG (PUT YOUR VALUES HERE)
// =======================
const BOT_TOKEN = "PUT_YOUR_BOT_TOKEN_HERE";
const CHANNEL_ID = "PUT_YOUR_CHANNEL_ID_HERE";
const SECRET_KEY = "Sikandar123";


// =======================
// DISCORD BOT
// =======================
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});


client.once("ready", () => {
  console.log(`✅ Bot logged in as ${client.user.tag}`);
});


// =======================
// EXPRESS SERVER
// =======================
const app = express();
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send(`Server running`);
});


// =======================
// REWARD ENDPOINT
// =======================
app.post("/reward", async (req, res) => {
  const { username, reward, key } = req.body;


  if (key !== SECRET_KEY) {
    return res.status(403).json({ success: false });
  }


  try {
    const channel = await client.channels.fetch(CHANNEL_ID);
    const lower = reward.toLowerCase();
    let commands = [];


    // DAILY
    if (lower === "day1") {
      commands.push(`eco give ${username} 10000`);
    }
    else if (lower === "day2") {
      commands.push(`eco give ${username} 50000`);
    }
    else if (lower === "day3") {
      commands.push(`kit netherite ${username}`);
    }
    else if (lower === "day4") {
      commands.push(`eco give ${username} 100000`);
      commands.push(`lifestealz giveItem ${username} defaultheart 1`);
    }
    else if (lower === "day5") {
      commands.push(`spin add ${username} 1`);
    }
    else if (lower === "day6") {
      commands.push(`spin add ${username} 2`);
    }
    else if (lower === "day7") {
      commands.push(`eco give ${username} 1000000`);
      commands.push(`spin add ${username} 2`);
    }


    // SPIN
    else if (lower === "1hitsword") {
      commands.push(`minecraft:give ${username} minecraft:netherite_sword[minecraft:damage=2030,enchantments={sharpness:255}] 1`);
    }
    else if (lower === "5m") {
      commands.push(`eco give ${username} 5000000`);
    }
    else if (lower === "500k") {
      commands.push(`eco give ${username} 500000`);
    }
    else if (lower === "100k") {
      commands.push(`eco give ${username} 100000`);
    }
    else if (lower === "tryagain") {
      return res.json({ success: true });
    }


    for (const cmd of commands) {
      await channel.send(cmd);
    }


    res.json({ success: true });


  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});


// =======================
// START SERVER
// =======================
const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server started");
});


// =======================
// LOGIN BOT
// =======================
client.login(BOT_TOKEN);