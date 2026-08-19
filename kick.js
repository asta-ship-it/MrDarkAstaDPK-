// Commande !kick +numéro
// Retire un membre précis du groupe (admin uniquement, vérifié dans index.js)

module.exports = async function kickCommand(ctx) {
  const { signal, groupId, args, replyTo } = ctx;

  const target = args[0] || replyTo;
  if (!target) {
    return signal.sendMessage(
      groupId,
      "Utilisation : !kick +numéro (ou répondre au message de la personne)."
    );
  }

  try {
    await signal.removeMembers(groupId, [target]);
    return signal.sendMessage(groupId, `✅ ${target} a été retiré du groupe.`);
  } catch (err) {
    return signal.sendMessage(
      groupId,
      `❌ Impossible de retirer ${target} : ${err.message}`
    );
  }
};
