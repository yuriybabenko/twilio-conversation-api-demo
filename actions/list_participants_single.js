require('../common.js')();

const conversation = require('../components/conversation.js');
const participant = require('../components/participant.js');

(async function () {
    let c = await conversation.fetch(conversationSid).catch(errorHandler);

    let participants = await participant.list(c.sid).catch(errorHandler);
    participants.forEach((p) => {
        log('Participant SID: ' + p.sid);
        log("\t" + 'Identity: ' + p.identity);

        if (p.messagingBinding) {
            log("\t" + 'Type: ' + p.messagingBinding.type);
            log("\t" + 'Proxy Address: ' + p.messagingBinding.proxy_address);
            log("\t" + 'Address: ' + p.messagingBinding.address);
            log("\t" + 'Projected Address: ' + p.messagingBinding.projected_address);
        }
    });
})();