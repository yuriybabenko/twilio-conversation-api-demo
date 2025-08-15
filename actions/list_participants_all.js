require('../common.js')();

const conversation = require('../components/conversation.js');
const participant = require('../components/participant.js');

(async function () {
    let conversations = await conversation.list().catch(errorHandler);

    conversations.forEach(async (c) => {
        log('Conversation SID: ' + c.sid);

        let participants = await participant.list(c.sid).catch(errorHandler);
        participants.forEach((p) => {
            log("\t" + 'Participant SID: ' + p.sid);
            log("\t\t" + 'Identity: ' + p.identity);

            if (p.messagingBinding) {
                log("\t\t" + 'Type: ' + p.messagingBinding.type);
                log("\t\t" + 'Proxy Address: ' + p.messagingBinding.proxy_address);
                log("\t\t" + 'Address: ' + p.messagingBinding.address);
                log("\t\t" + 'Projected Address: ' + p.messagingBinding.projected_address);
            }
        });
    });
})();