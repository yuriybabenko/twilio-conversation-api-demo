const dotenv = require('dotenv');
const twilio = require("twilio");

dotenv.config({
    path: __dirname + '/.env'
});

module.exports = function () {
    this.env = process.env;
    this.client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

    this.webUser = process.env.WEB_USER_IDENTITY;
    this.conversationSid = process.env.CONVERSATION_SID;
    this.numberCell = process.env.NUMBER_CELL;
    this.numberCell2 = process.env.NUMBER_CELL2;
    this.numberLocal = process.env.NUMBER_LOCAL;
    this.numberLocal2 = process.env.NUMBER_LOCAL2;

    // Helper
    log = function (m, separator) {
        console.log(m);

        if (separator) {
            console.log('--------------------');
        }
    }

    // Common error handler callback
    errorHandler = function (error) {
        console.error("\n---------!!!---------\n");
        console.error('Error code:', error.code);
        console.error(error.message);
        console.error("\n---------!!!---------\n");
    }
}

