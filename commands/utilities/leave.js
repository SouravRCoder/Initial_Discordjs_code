const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { getVoiceConnection,VoiceConnectionStatus } = require('@discordjs/voice');



module.exports = {
    data: new SlashCommandBuilder()
        .setName('leave')
        .setDescription('Leave from VC'),

    async execute(interaction) {
        const connection = getVoiceConnection(interaction.guild.id);


        
        connection.destroy();
        
        if (VoiceConnectionStatus.Destroyed){
            interaction.reply({content:"Disconnected!!"});
        };
    }
}