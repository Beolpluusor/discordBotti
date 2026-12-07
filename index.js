require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Kirjauduttu sisään: ${client.user.tag}`);
});

client.on('messageCreate', (message) => {

    if (message.author.bot) return;

    if (message.content === '!ping') {
        message.reply('Pong!');
    }

});

client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    if (message.content === '!ping') {
        message.reply('Pong!');

    if (message.content === 'noppa!') {
        const luku = Math.floor(Math.random() * 6) + 1;
        message.reply('Heitit numeron ${luku}');
    }

    if (message.content === '!aika') {
        message.reply(new Date().toLocaleString('fi-FI'));
    } 
    }
});
client.login(process.env.TOKEN);