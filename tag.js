// Commande !tag / !everyone
// Mentionne tous les membres du groupe dans un message

module.exports = async function tagCommand(ctx) {
  const { signal, groupId, args } = ctx;
  const group = await signal.getGroup(groupId);
  const members = group.members || [];

  if (!members.length) {
    return signal.sendMessage(groupId, "Aucun membre trouvé dans ce groupe.");
  }

  const customText = args.join(" ") || "Attention à tous !";
  let text = customText + "\n";
  const mentions = [];
  let cursor = text.length;

  for (const member of members) {
    const placeholder = "\uFFFC"; // caractère objet, requis par le format mention
    mentions.push({
      start: cursor,
      length: placeholder.length,
      author: member,
    });
    text += placeholder + " ";
    cursor = text.length;
  }

  return signal.sendMessage(groupId, text, mentions, true);
};
