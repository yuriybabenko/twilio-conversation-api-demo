require('../common.js')();

const conversation = require('../components/conversation.js');

(async function () {
    log('Deleting all previous conversations.');

    let conversations = await conversation.list().catch(errorHandler);
    conversations.forEach((c) => {
        log('Deleting conversation: ' + c.sid);

        conversation.delete(c.sid).catch(errorHandler);
    });
})();