const fs = require("fs");
const path = require("path");
const SignalClient = require("./signalClient");

// Charge la config (copier config.example.json -> config.json avant de lancer)
const configPath = path.join(__dirname, "config.json");
if (!fs.existsSync(configPath)) {
  console.error(
    "❌ config.json introuvable. Copiez config.example.json vers config.json et remplissez vos infos."
  );
  process.exit(1);
}
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

const signal = new SignalClient(config);

// Chargement dynamique des commandes du dossier /commands
const commands = {};
const commandsDir = path.join(__dirname, "commands");
fs.readdirSync(commandsDir).forEach((file) => {
  if (file.endsWith(".js")) {
    const name = file.replace(".js", "");
    commands[name] = require(path.join(commandsDir, file));
  }
});

const ADMIN_ONLY = new Set(["kick", "kickall"]);

function isAdmin(sender) {
  return config.admins.includes(sender);
}

async function handleMessage(envelope) {
  const dataMessage = envelope.envelope?.dataMessage;
  if (!dataMessage || !dataMessage.message) return;

  const text = dataMessage.message.trim();
  const sender = envelope.envelope.sourceNumber || envelope.envelope.source;
  const groupId = dataMessage.groupInfo?.groupId;

  if (!groupId) return; // ce bot répond uniquement dans les groupes
  if (!text.startsWith(config.prefix)) return;

  const [cmdRaw, ...args] = text.slice(config.prefix.length).split(/\s+/);
  const cmdName = cmdRaw.toLowerCase();

  if (!commands[cmdName]) return;

  if (ADMIN_ONLY.has(cmdName) && !isAdmin(sender)) {
    await signal.sendMessage(
      groupId,
      "⛔ Seuls les admins du bot peuvent utiliser cette commande."
    );
    return;
  }

  const ctx = {
    signal,
    config,
    groupId,
    sender,
    args,
    replyTo: dataMessage.quote?.author,
  };

  try {
    await commands[cmdName](ctx);
  } catch (err) {
    console.error(`Erreur commande ${cmdName} :`, err.message);
    await signal.sendMessage(groupId, `❌ Erreur : ${err.message}`);
  }
}

async function pollLoop() {
  console.log(`🤖 ${config.botName} démarré. En écoute...`);
  while (true) {
    try {
      const messages = await signal.receive();
      for (const envelope of messages) {
        await handleMessage(envelope);
      }
    } catch (err) {
      console.error("Erreur de réception :", err.message);
    }
    await new Promise((r) => setTimeout(r, config.pollIntervalMs || 2000));
  }
}

pollLoop();
