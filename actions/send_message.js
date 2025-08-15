require('../common.js')();

const conversation = require('../components/conversation.js');
const message = require('../components/message.js');

(async function () {
    let c = await conversation.fetch(conversationSid).catch(errorHandler);

    log('Sending message from ' + webUser);
    await message.sendFromAuthor(c.sid, webUser, 'Message from WEB_USER');

    log('Sending message from ' + numberLocal);
    await message.sendFromNumber(c.sid, numberLocal, 'Message from NUMBER_LOCAL');
})();