const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { getVoiceConnection, VoiceConnectionStatus,createAudioPlayer } = require('@discordjs/voice');
const { createAudioResource, StreamType } = require('@discordjs/voice');



module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Play a random song!!'),

    async execute(interaction) {
        const connection = getVoiceConnection(interaction.guild.id);
        const player = createAudioPlayer();
        const resource = createAudioResource("E:\\Bot\\Initial_Discordjs_code\\music.mp3");
        
        
        player.play(resource)

        connection.subscribe(player)
    }
}