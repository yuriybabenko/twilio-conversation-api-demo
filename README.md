#### Twilio Conversation API Demo

This package contains non-production, demo scripts that interact with Twilio's 
Conversations API through the Node SDK. These are meant for local-development
testing and experimentation. 

#### How to use

1. Clone repository.
2. From the root of the repository, run `npm install`.
3. Copy `.env.default` to `.env`, and populate values.
4. From the `actions` directory, run individual scripts via `node script_name.js`.

#### Tips

- View list of existing conversations in [Console Logs](https://console.twilio.com/us1/monitor/logs/conversations).
- Follow the [Conversations Quickstart](https://www.twilio.com/docs/conversations/quickstart)
to spin up a web-based chat interface that can be used as a participant in
the Conversations API messages. When generating the chat token via
`twilio token:chat ...`, use the value of `WEB_USER_IDENTITY` (in your `.env`)
for the identity parameter. For the `chat-service-sid` parameter, use the value
that `create_*_conversation.js` scripts will output.
