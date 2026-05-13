const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const WELCOME_CHANNEL_ID = "1504208676116893849";
const GUILD_ID           = "1504208675299000582";

// URL publique de ton logo Street Nova (héberge-le sur imgur ou cdn.discordapp si besoin)
const LOGO_URL =
  "https://i.imgur.com/REMPLACE_PAR_TON_LOGO.png"; // ← remplace par l'URL réelle du logo
// ──────────────────────────────────────────────────────────────────────────────

client.once("ready", () => {
  console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  // Vérification : bon serveur
  if (member.guild.id !== GUILD_ID) return;

  const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
  if (!channel) {
    console.error("❌ Salon de bienvenue introuvable !");
    return;
  }

  // Photo de profil du membre (512px, avec fallback sur l'avatar par défaut)
  const avatarURL =
    member.user.displayAvatarURL({ size: 512, extension: "png" }) ??
    member.user.defaultAvatarURL;

  const embed = new EmbedBuilder()
    // Titre principal avec le pseudo
    .setTitle(`🌟 Bienvenue sur Street Nova, ${member.user.username} !`)

    // Description avec la mention
    .setDescription(
      `${member} **Bienvenue !** 🎉\n\n` +
      `Nous sommes ravis de t'accueillir dans la famille **Street Nova**.\n` +
      `Explore le serveur et fais-toi une place parmi nous ! 🔥`
    )

    // Photo de profil du membre en grand (image principale)
    .setImage(avatarURL)

    // Photo de profil aussi en vignette (coin haut droit)
    .setThumbnail(avatarURL)

    // Couleur violet Street Nova
    .setColor(0x7B2FBE)

    // Logo Street Nova en bas à droite (footer icon)
    .setFooter({
      text: "Street Nova",
      iconURL: LOGO_URL,
    })

    // Date d'arrivée
    .setTimestamp()

    // Champs d'info
    .addFields(
      {
        name: "👤 Pseudo",
        value: `\`${member.user.username}\``,
        inline: true,
      },
      {
        name: "📅 Compte créé le",
        value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:D>`,
        inline: true,
      },
      {
        name: "🏠 Membres",
        value: `Tu es le **${member.guild.memberCount}ème** membre !`,
        inline: true,
      }
    );

  try {
    await channel.send({ content: `> ${member} vient de rejoindre le serveur !`, embeds: [embed] });
    console.log(`✅ Message de bienvenue envoyé pour ${member.user.tag}`);
  } catch (err) {
    console.error("❌ Erreur lors de l'envoi du message :", err);
  }
});

client.login(process.env.DISCORD_TOKEN);
