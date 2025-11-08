// const exampleEmbed = new EmbedBuilder()
// .setColor(0x0099FF)
// .setTitle('Some title')
// .setURL('https://discord.js.org/')
// .setAuthor({ name: 'Some name', iconURL: 'https://i.imgur.com/AfFp7pu.png', url: 'https://discord.js.org' })
// .setDescription('Some description here')
// .setThumbnail('https://i.imgur.com/AfFp7pu.png')
// .addFields(
//     { name: 'Regular field title', value: 'Some value here' },
//     { name: '\u200B', value: '\u200B' },
//     { name: 'Inline field title', value: 'Some value here', inline: true },
//     { name: 'Inline field title', value: 'Some value here', inline: true },
// )
// .addFields({ name: 'Inline field title', value: 'Some value here', inline: true })
// .setImage('https://i.imgur.com/AfFp7pu.png')
// .setTimestamp()
// .setFooter({ text: 'Some footer text here', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

// channel.send({ embeds: [exampleEmbed] });

const ytdl = require('ytdl-core');

console.log(ytdl)

ytdl('https://www.youtube.com/watch?v=c-FKlE3_kHo&list=PL4fGSI1pDJn5JXkyIohg2RstsbL2SnRew&ab_channel=GuruRandhawa', { filterFormats: 'mp3' });