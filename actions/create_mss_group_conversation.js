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

    let participants = [
        '{"messaging_binding": {"address": "' + numberCell + '"}}',
        '{"messaging_binding": {"address": "' + numberCell2 + '"}}',
        '{"identity": "' + webUser + '","messaging_binding": {"projected_address": "' + numberLocal + '"}}',
    ];

    let cP = await conversation.createWithParticipants("MMS group conversation", participants).catch(errorHandler);

    log('New conversation SID: ' + cP.sid);
    log('New conversation chat service SID: ' + cP.chatServiceSid);
})();