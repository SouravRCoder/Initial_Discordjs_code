const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config(); // optional, if you use a .env file

const TOKEN = process.env.TOKEN || '<YOUR_BOT_TOKEN_HERE>';

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

async function deleteAllGlobal() {
  console.log('Fetching global application commands...');
  const commands = await client.application.commands.fetch();
  console.log(`Found ${commands.size} global command(s). Deleting...`);
  for (const command of commands.values()) {
    try {
      await command.delete();
      console.log(`Deleted global command: ${command.name} (${command.id})`);
    } catch (err) {
      console.error(`Failed to delete global command ${command.name} (${command.id}):`, err);
    }
  }
  console.log('Finished deleting global commands.');
}

async function deleteAllGuildCommands() {
  console.log('Iterating guilds to delete guild commands...');
  // Make sure the guilds cache is populated. If your bot is in many guilds, you may need to fetch them.
  await client.guilds.fetch(); // ensures cache is filled
  for (const [guildId, guild] of client.guilds.cache) {
    try {
      console.log(`Fetching commands for guild ${guildId} (${guild.name})...`);
      const guildCommands = await guild.commands.fetch();
      console.log(`  Found ${guildCommands.size} commands in guild ${guild.name}. Deleting...`);
      for (const cmd of guildCommands.values()) {
        try {
          await cmd.delete();
          console.log(`  Deleted guild command: ${cmd.name} (${cmd.id})`);
        } catch (err) {
          console.error(`  Failed to delete guild command ${cmd.name} (${cmd.id}) in ${guild.name}:`, err);
        }
      }
    } catch (err) {
      console.error(`Failed to fetch/delete commands for guild ${guildId}:`, err);
    }
  }
  console.log('Finished deleting guild commands for all guilds.');
}

async function deleteByName(name) {
  console.log(`Deleting commands named "${name}" globally and in guilds...`);
  // Global
  const global = await client.application.commands.fetch();
  for (const cmd of global.values()) {
    if (cmd.name === name) {
      try {
        await cmd.delete();
        console.log(`Deleted global command: ${name} (${cmd.id})`);
      } catch (err) {
        console.error(`Failed to delete global command ${name}:`, err);
      }
    }
  }

  // Per guild
  await client.guilds.fetch();
  for (const [guildId, guild] of client.guilds.cache) {
    try {
      const guildCommands = await guild.commands.fetch();
      for (const cmd of guildCommands.values()) {
        if (cmd.name === name) {
          try {
            await cmd.delete();
            console.log(`Deleted command ${name} (${cmd.id}) in guild ${guild.name}`);
          } catch (err) {
            console.error(`Failed to delete command ${name} (${cmd.id}) in guild ${guild.name}:`, err);
          }
        }
      }
    } catch (err) {
      console.error(`Error while checking guild ${guildId} (${guild.name}):`, err);
    }
  }
  console.log('Finished deleteByName.');
}

async function deleteById(id) {
  // Try global first
  try {
    const cmd = await client.application.commands.fetch(id);
    if (cmd) {
      await cmd.delete();
      console.log(`Deleted global command id ${id} (${cmd.name})`);
      return;
    }
  } catch (e) {
    // ignore if not found globally
  }

  // Try guilds
  await client.guilds.fetch();
  for (const [guildId, guild] of client.guilds.cache) {
    try {
      const gcmd = await guild.commands.fetch(id);
      if (gcmd) {
        await gcmd.delete();
        console.log(`Deleted command id ${id} (${gcmd.name}) in guild ${guild.name}`);
        return;
      }
    } catch (e) {
      // ignore not found errors, but log others
      if (e.code !== 10062 && e.code !== 10008) { // optional: handle specific API error codes gracefully
        console.error(`Error checking command id ${id} in guild ${guildId}:`, e);
      }
    }
  }

  console.log(`Command id ${id} not found globally or in any cached guilds.`);
}

// Entry point: run the function(s) you want after ready
client.once('ready', async () => {
  console.log(`Logged in as ${client.user.tag}`);

  try {
    // choose one (or combine) depending on what you want to do:
    // await deleteAllGlobal();
    // await deleteAllGuildCommands();
    // await deleteByName('ping');
    // await deleteById('123456789012345678');

    // Example: delete everything everywhere:
    await deleteAllGlobal();
    await deleteAllGuildCommands();

    console.log('All requested deletions complete. Exiting...');
  } catch (err) {
    console.error('Error during deletion operations:', err);
  } finally {
    client.destroy(); // logout and clean up
    process.exit(0);
  }
});

client.login(TOKEN).catch(err => {
  console.error('Failed to login:', err);
  process.exit(1);
});
