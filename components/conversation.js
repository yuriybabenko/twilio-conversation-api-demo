exports.list = async function () {
    const conversations = await client.conversations.v1.conversations.list({
        // limit: 20,
    });

    return conversations;
}

exports.delete = async function (conversationSid) {
    await client.conversations.v1
        .conversations(conversationSid)
        .remove();
}

exports.create = async function (conversationName) {
    const conversation = await client.conversations.v1.conversations.create({
        friendlyName: conversationName,
    });

    return conversation;
}

exports.createWithParticipants = async function (conversationName, participants) {
    const conversation =
        await client.conversations.v1.conversationWithParticipants.create({
            friendlyName: conversationName,
            participant: participants,
        });

    return conversation;
}

exports.fetch = async function (conversationSid) {
    const conversation = await client.conversations.v1
        .conversations(conversationSid)
        .fetch();

    return conversation;
}



