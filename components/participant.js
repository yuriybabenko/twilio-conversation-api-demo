exports.list = async function (conversationSid) {
    const participants = await client.conversations.v1
        .conversations(conversationSid)
        .participants.list(
            // { limit: 20 }
        );

    return participants;
}

exports.addProxySMS = async function (conversationSid, proxyNumber, addressNumber) {
    const participant = await client.conversations.v1
        .conversations(conversationSid)
        .participants.create({
            "messagingBinding.address": addressNumber,
            "messagingBinding.proxyAddress": proxyNumber,
        });

    return participant;
}

exports.addSMS = async function (conversationSid, addressNumber) {
    const participant = await client.conversations.v1
        .conversations(conversationSid)
        .participants.create({
            "messagingBinding.address": addressNumber,
        });

    return participant;
}

exports.addProjected = async function (conversationSid, identity, projectedNumber) {
    const participant = await client.conversations.v1
        .conversations(conversationSid)
        .participants.create({
            "identity": identity,
            "messagingBinding.projectedAddress": projectedNumber,
        });

    return participant;
}

exports.addChat = async function (conversationSid, identity) {
    const participant = await client.conversations.v1
        .conversations(conversationSid)
        .participants.create({
            identity: identity
        });

    return participant;
}