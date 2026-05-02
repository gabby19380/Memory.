const { Client, GatewayIntentBits } = require("discord.js");
const fs = require("fs");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

let memory = [];

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  memory.push({
    user: message.author.username,
    content: message.content,
    time: Date.now()
  });

  if (memory.length > 200) memory.shift();

  if (message.content === "!resume") {
    const stats = {};

    memory.forEach(m => {
      stats[m.user] = (stats[m.user] || 0) + 1;
    });

    const top = Object.entries(stats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(x => `${x[0]} (${x[1]} messages)`);

    message.reply("🧠 Résumé serveur :\n" + top.join("\n"));
  }

  if (message.content.includes("drama")) {
    message.reply("🔥 Drama détecté. J’enregistre tout.");
  }
});

client.login(process.env.TOKEN);
