require('../common.js')();

const conversation = require('../components/conversation.js');
const participant = require('../components/participant.js');

(async function () {
    let c = await conversation.fetch(conversationSid).catch(errorHandler);

    // 10DLC #1 which will proxy to cell
    let local_proxy_1 = await participant.addProxySMS(c.sid, numberLocal, numberCell);
    log("\t" + 'New Proxy participant SID: ' + local_proxy_1.sid + ' (' + numberLocal + ' : ' + numberCell + ')');

    // 10DLC #2 which will proxy to same cell
    let local_proxy_2 = await participant.addProxySMS(c.sid, numberLocal2, numberCell);
    log("\t" + 'New Proxy participant SID: ' + local_proxy_2.sid + ' (' + numberLocal2 + ' : ' + numberCell + ')');

    // Web chat user
    let web = await participant.addChat(c.sid, webUser);
    log("\t" + 'New Chat participant SID: ' + web.sid + ' (' + webUser + ')');
})();