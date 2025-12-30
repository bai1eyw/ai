require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const fs = require("fs");
const OpenAI = require("openai");
const { getMemory, saveMemory } = require("./memory");

const ERLC_KNOWLEDGE = fs.readFileSync("./erlc_knowledge.txt", "utf8");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
  client.user.setActivity("ER:LC | @ me to ask", { type: 0 });
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (!message.mentions.has(client.user)) return;

  const content = message.content.replace(`<@${client.user.id}>`, "").trim();
  if (!content) return message.reply("Ask me about ER:LC or this server.");

  const guild = message.guild;
  const memory = getMemory(guild.id);

  // Memory learning (admin only)
  if (content.toLowerCase().startsWith("remember:")) {
    if (!message.member.permissions.has("ManageGuild")) {
      return message.reply("❌ Only admins can teach me.");
    }
    const note = content.replace(/remember:/i, "").trim();
    memory.notes.push(note);
    saveMemory(guild.id, memory);
    return message.reply("✅ Saved for this server.");
  }

  const serverInfo = `
Server: ${guild.name}
Members: ${guild.memberCount}
Roles: ${guild.roles.cache.map(r => r.name).join(", ")}
Memory Notes: ${memory.notes.join(" | ")}
`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are DispatchAI, an ER:LC Discord assistant.
Only answer ER:LC, roleplay, or server-related questions.
Never answer NSFW, hacking, or illegal content.
`
        },
        {
          role: "user",
          content: `
ER:LC Knowledge:
${ERLC_KNOWLEDGE}

Server Info:
${serverInfo}

Question:
${content}
`
        }
      ]
    });

    message.reply(res.choices[0].message.content);
  } catch (err) {
    console.error(err);
    message.reply("❌ Error answering that.");
  }
});

client.login(process.env.DISCORD_TOKEN);
