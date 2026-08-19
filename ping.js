module.exports = async function pingCommand(ctx) {
  const { signal, groupId } = ctx;
  return signal.sendMessage(groupId, "🏓 Pong !");
};
