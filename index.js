const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

// إنشاء الكلاينت
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// لما البوت يشتغل
client.once('clientReady', () => {
  console.log(`البوت اشتغل: ${client.user.tag}`);

  const guild = client.guilds.cache.get('1332464610250326111');
  console.log('السيرفر:', guild?.name);

  const channel = guild?.channels.cache.get('1454444715704451164');
  console.log('الروم:', channel?.name);

  if (!guild || !channel) {
    console.log('❌ مشكلة في ID السيرفر أو الروم');
    return;
  }

  joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator
  });

  console.log('✅ دخل الروم وساكت');
});

// تسجيل الدخول
client.login(process.env.TOKEN);
