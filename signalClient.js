const axios = require("axios");

class SignalClient {
  constructor(config) {
    this.baseUrl = config.signalApiUrl;
    this.botNumber = config.botNumber;
  }

  // Récupère les nouveaux messages reçus
  async receive() {
    const res = await axios.get(
      `${this.baseUrl}/v1/receive/${encodeURIComponent(this.botNumber)}`
    );
    return res.data || [];
  }

  // Envoie un message texte dans un groupe ou à un contact
  async sendMessage(recipientOrGroupId, message, mentions = [], isGroup = false) {
    const payload = {
      message,
      number: this.botNumber,
      recipients: isGroup ? [recipientOrGroupId] : [recipientOrGroupId],
    };
    if (mentions.length) payload.mentions = mentions;

    return axios.post(`${this.baseUrl}/v2/send`, payload);
  }

  // Récupère les infos d'un groupe (dont la liste des membres)
  async getGroup(groupId) {
    const res = await axios.get(
      `${this.baseUrl}/v1/groups/${encodeURIComponent(
        this.botNumber
      )}/${encodeURIComponent(groupId)}`
    );
    return res.data;
  }

  // Met à jour un groupe pour retirer un ou plusieurs membres
  async removeMembers(groupId, members) {
    return axios.put(
      `${this.baseUrl}/v1/groups/${encodeURIComponent(
        this.botNumber
      )}/${encodeURIComponent(groupId)}`,
      { members: [], removeMembers: members }
    );
  }
}

module.exports = SignalClient;
