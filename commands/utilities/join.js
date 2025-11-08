const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { joinVoiceChannel, VoiceConnectionStatus } = require('@discordjs/voice');



module.exports = {
    data: new SlashCommandBuilder()
        .setName('join')
        .setDescription('Join into VC'),

    async execute(interaction) {
        

        const voiceChannelId = interaction.member.voice.channel
        // console.log(voiceChannelId);

        if (voiceChannelId) {

            const connection = joinVoiceChannel({
                channelId: voiceChannelId.id,
                guildId: voiceChannelId.guild.id,
                adapterCreator: voiceChannelId.guild.voiceAdapterCreator,
            });
            connection.on(VoiceConnectionStatus.Ready, (oldState, newState) => {
                console.log('The connection has entered the Ready state - ready to play audio!');
                interaction.reply({ content: `Successfully Connected in VC Channel!!`});
            });

        } else {
            interaction.reply({ content: `You are not in any Voice channel!`});
        }

    }
}