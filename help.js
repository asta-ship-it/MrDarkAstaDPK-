module.exports = async function helpCommand(ctx) {
  const { signal, groupId, config } = ctx;
  const p = config.prefix;
  const text = [
    `🤖 *${config.botName}* — commandes disponibles :`,
    `${p}tag [message] — mentionne tous les membres`,
    `${p}kick +numéro — retire un membre (admin)`,
    `${p}kickall — retire tous les membres sauf les admins (admin)`,
    `${p}ping — vérifie que le bot répond`,
    `${p}help — affiche ce message`,
  ].join("\n");

  return signal.sendMessage(groupId, text);
};
