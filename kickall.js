// Commande !kickall
// Retire TOUS les membres du groupe sauf les admins listés dans config.json
// et le numéro du bot lui-même. Action irréversible : à utiliser avec prudence.

module.exports = async function kickallCommand(ctx) {
  const { signal, groupId, config } = ctx;
  const group = await signal.getGroup(groupId);
  const members = group.members || [];

  const protectedNumbers = new Set([
    ...config.admins,
    config.botNumber,
  ]);

  const toRemove = members.filter((m) => !protectedNumbers.has(m));

  if (!toRemove.length) {
    return signal.sendMessage(groupId, "Il n'y a personne à retirer.");
  }

  try {
    await signal.removeMembers(groupId, toRemove);
    return signal.sendMessage(
      groupId,
      `✅ ${toRemove.length} membre(s) retiré(s) du groupe.`
    );
  } catch (err) {
    return signal.sendMessage(
      groupId,
      `❌ Erreur lors du kickall : ${err.message}`
    );
  }
};
