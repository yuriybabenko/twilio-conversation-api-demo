require('../common.js')();

const conversation = require('../components/conversation.js');

(async function () {
    /*
    log('Deleting all previous conversations.');

    let conversations = await conversation.list().catch(errorHandler);
    conversations.forEach((c) => {
        log('Deleting conversation: ' + c.sid);

        conversation.delete(c.sid).catch(errorHandler);
    });
    */

    log('Creating new conversation.');

    let c = await conversation.create("My new conversation").catch(errorHandler);
    log('New conversation SID: ' + c.sid);
    log('New conversation chat service SID: ' + c.chatServiceSid);
})();