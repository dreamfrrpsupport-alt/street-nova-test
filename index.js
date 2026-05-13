const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const WELCOME_CHANNEL_ID = "1504211543603150939";
const GUILD_ID           = "1504208675299000582";

// ⚠️ Remplace par l'URL directe de ton logo Street Nova hébergé sur imgur
const LOGO_URL = "https://imgur.com/a/i5m2lRJ";
// ──────────────────────────────────────────────────────────────────────────────

client.once("ready", () => {
  console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  if (member.guild.id !== GUILD_ID) return;

  const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
  if (!channel) {
    console.error("❌ Salon de bienvenue introuvable !");
    return;
  }

  const embed = new EmbedBuilder()
    // Couleur de la bordure gauche : violet Street Nova
    .setColor(0x7B2FBE)

    // Texte au dessus de l'image (comme DraftBot)
    .setDescription(
      `## ${member} Bienvenue !\n\n` +
      `Heureux de t'accueillir sur **Street Nova**, ${member.user.username} ! 🔥`
    )

    // ✅ L'image GRANDE dans l'embed (comme DraftBot) = ton logo Street Nova
    .setImage(LOGO_URL)

    // Photo de profil du membre en vignette (coin haut droit)
    .setThumbnail(
      member.user.displayAvatarURL({ size: 512, extension: "png" })
    )

    // Footer discret
    .setFooter({
      text: `Street Nova • Membre n°${member.guild.memberCount}`,
      iconURL: LOGO_URL,
    })

    .setTimestamp();

  try {
    await channel.send({
      content: `**Ho ! Un nouveau membre !**\n🎉 Bienvenue **${member.user.username}** 🎉!`,
      embeds: [embed],
    });
    console.log(`✅ Bienvenue envoyé pour ${member.user.tag}`);
  } catch (err) {
    console.error("❌ Erreur lors de l'envoi :", err);
  }
});

client.login(process.env.DISCORD_TOKEN);
