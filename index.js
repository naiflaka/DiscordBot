
const { Client, GatewayIntentBits, PermissionFlagsBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`تم تشغيل البوت: ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.author.bot || !message.guild) return;

  const args = message.content.trim().split(/\s+/);
  const command = args[0];

  if (command === '#مسح') {
    if (!message.member.permissions.has(PermissionFlagsBits.ManageMessages)) {
      return message.reply('ما عندك صلاحية مسح الرسائل.');
    }

    const amount = Number(args[1]);

    if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
      return message.reply('اكتب عددًا من 1 إلى 100. مثال: #مسح 50');
    }

    const deleted = await message.channel.bulkDelete(amount, true);
    return message.channel.send(`تم مسح ${deleted.size} رسالة.`);
  }

  if (command === '#قفل') {
    if (!message.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
      return message.reply('ما عندك صلاحية قفل الشات.');
    }

    await message.channel.permissionOverwrites.edit(
      message.guild.roles.everyone,
      { SendMessages: false }
    );

    return message.channel.send('تم قفل الشات.');
  }

  if (command === '#فتح') {
    if (!message.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
      return message.reply('ما عندك صلاحية فتح الشات.');
    }

    await message.channel.permissionOverwrites.edit(
      message.guild.roles.everyone,
      { SendMessages: null }
    );

    return message.channel.send('تم فتح الشات.');
  }
});

client.login(process.env.DISCORD_TOKEN);
