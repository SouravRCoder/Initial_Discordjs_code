const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { getVoiceConnection, VoiceConnectionStatus,createAudioPlayer } = require('@discordjs/voice');
const { createAudioResource, StreamType } = require('@discordjs/voice');

const ytdl = require("@distube/ytdl-core");
const fs =  require('fs')




module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Play a random song!!'),

    async execute(interaction) {
        const connection = getVoiceConnection(interaction.guild.id);
        if (!connection){
            interaction.reply({content:`PanduMusic is not in voice Channel. Use */join* first`})
        }
        const player = createAudioPlayer();
        const stream = ytdl(' ', { filter: 'audioonly' });

        const resource = createAudioResource("E:\\Bot\\Initial_Discordjs_code\\music.mp3");
        // "E:\\Bot\\Initial_Discordjs_code\\music.mp3"


        
        player.play(resource)

        connection.subscribe(player)

        interaction.reply({content:`A song is Playing !`})
    }
}