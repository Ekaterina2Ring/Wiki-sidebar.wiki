# WebSocket
Genesys doc se vsemi informacemi: https://developer.genesys.cloud/notificationsalerts/notifications/

Je potreba vytvorit channel (stream) pres ktery pak probiha komunikace.
Do channelu se pak subscribuji topics (eventy).
Topics jsou limitovane, proto je dobre je kombinovat. Priklad:

Separate topics
```
[
  {
    "id": "v2.users.00000000-0000-0000-0000-000000000000.routingStatus"
  },
  {
    "id": "v2.users.00000000-0000-0000-0000-000000000000.presence"
  },
  {
    "id": "v2.users.00000000-0000-0000-0000-000000000000.outofoffice"
  }
]
```
Combined topic
```
[
  {
    "id": "v2.users.00000000-0000-0000-0000-000000000000?routingStatus&presence&outofoffice"
  }
]
```

## Pouzivane topics u nas:
Agent State
`v2.users.{id}.routingStatus`
`v2.users.{id}.presence`
`v2.users.{id}.outofoffice`

Campaign Progress
`v2.outbound.campaigns.{id}.progress`

Conv Agg By Queue, Queue Observ By Media Type, Queue Observ
`v2.analytics.queues.{id}.observations`

Conv Agg By WrapUp
`v2.analytics.wrapup.{id}.aggregates`

Flow Agg, Flow Observ
`v2.analytics.flow.{id}.aggregates`

User Agg, User Observ, User Status Agg
`v2.analytics.users.{id}.aggregates`

## Limitace
- Channels remain active for 24 hours. To maintain a channel for longer than 24 hours, resubscribe to topics.
- You can create up to 20 channels per user and application. When the channel limit is reached, then the new channel replaces the oldest channel that does not have an active connection.
- Each WebSocket connection is limited to 1,000 topics. If you subscribe to more than 1,000 topics, then the notification service returns a 400 error code.
- Each channel can only be used by one WebSocket at a time. If you connect a second WebSocket with the same channel ID, the first WebSocket disconnects.
- Guests cannot subscribe or unsubscribe to topics over WebSockets.

## Subscribe to topics
Subscribe/Unsubcribe k topics lze delat

pres REST API

[[/.attachments/image-510a9d0a-3dba-4104-9b14-348a89be5d98.png|image.png]]
[[/.attachments/image-c2cb083d-a232-48f8-a487-a3805aa0aa6d.png|image.png]]

nebo pres WebSockets
```
{
  "message": "subscribe",
  "topics": [
    "topic-1",
    "topic-2",
    "topic-n"
  ],
  "correlationId": "<alphanumeric string>"
}
```

```
{
  "message": "unsubscribe",
  "topics": [
    "topic-1",
    "topic-2",
    "topic-n"
  ],
  "correlationId": "<alphanumeric string>"
}
```
The `correlationId` is there simply to help you match responses to requests. It can be any alphanumeric string of your choice of 100 or fewer characters; whatever you provide will be returned in the response to that request.


