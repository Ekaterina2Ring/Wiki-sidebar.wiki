When creating a session, there is a special parameter **Context**, which is included in the event when a **onSessionClosed** or **onSessionSwitched** handler triggers. This could be useful, if CIF (Channel Integration Framework) sends info about other channel providers.

Example:
```javascript
const sessionParameters = {
  templateName: 'tworing_session',
  templateParameters: {...},
  context: 'tworing_voice'
}

Microsoft.CIFramework.createSession(sessionParameters)
```

Console output:
```
[CRM Connection] handle switched session {"sessionId":"session-id-1","focused":true,"context":"tworing_voice"}
[CRM Connection] handle closed session {"sessionId":"session-id-1","context":"tworing_voice"}
```