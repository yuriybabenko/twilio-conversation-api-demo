exports.sendFromNumber = async function (conversationSid, numberFrom, messageBody) {
    const message = await client.conversations.v1
        .conversations(conversationSid)
        .messages.create({
            from: numberFrom,
            body: messageBody,
        });

    return message;
}

exports.sendFromAuthor = async function (conversationSid, author, messageBody) {
    const message = await client.conversations.v1
        .conversations(conversationSid)
        .messages.create({
            author: author,
            body: messageBody,
        });

    return message;
}