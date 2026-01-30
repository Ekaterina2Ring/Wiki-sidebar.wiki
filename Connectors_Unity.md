# Unity

## Unity API
Address: `cuc14.2ring.cz`
User: `cucadmin`
Pwd: `TwoRing123-`

[[/.attachments/image-135efe27-c2ff-4103-a1f7-0c12f1fdd8d7.png|image.png]]

## Testing
Missing messages for distribution lists.

### Testing grid `DistributionListsUnreadMessages`:
Start the connector and after the data collection has completed, execute the query below.
!!! Data collection, which runs on connector start and then every 60 minutes, will truncate the manually inserted data.

```
INSERT INTO [enumeration].[Message] ([MsgId], [Read], [Dispatch], [Secure], [Priority], [Sensitivity], [ArrivalTime], [MsgType])
VALUES ('0:5A407F54-8891-4FC2-B931-A8B7E6BFB623', 0, 0, 0, 'Normal', 'Normal', '2023-05-16 14:22:37.000', 'Voice')

INSERT INTO [enumeration].[MessageRecipient]([ObjectId], [MsgId], [RecipientType], [RecipientTimeZoneOffset])
VALUES ('333', '0:5A407F54-8891-4FC2-B931-A8B7E6BFB623', 3, 120)

----

INSERT INTO [enumeration].[Message] ([MsgId], [Read], [Dispatch], [Secure], [Priority], [Sensitivity], [ArrivalTime], [MsgType])
VALUES ('0:A27151CE-F3A0-4558-8B53-BA47C04A7838', 0, 0, 0, 'Normal', 'Normal', '2023-05-16 14:22:37.000', 'Voice')

INSERT INTO [enumeration].[MessageRecipient]([ObjectId], [MsgId], [RecipientType], [RecipientTimeZoneOffset])
VALUES ('333', '0:A27151CE-F3A0-4558-8B53-BA47C04A7838', 3, 120)

----
INSERT INTO [dbo].[UserDefinedDistributionList]([DtmfAccessId], [Alias], [DisplayName], [SmtpAddress])
VALUES ('333', 'Dev Test', 'Dev Test', '333')

```

---

ke studiu:  
http://www.ciscounitytools.com/CodeSamples/Connection/CUPI/CUPI.html  
https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/REST-API/CUPI_API/b_CUPI-API/b_CUPI-API_chapter_01011.html  
https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/REST-API/CUPI_API/b_CUPI-API/b_CUPI-API_chapter_0100110.html  

---
## Errors
{"errors":{"code":"NOT_AUTHORIZED","message":"User does not have root message access: 25c40238-3176-4fe8-8d0f-575be306b8e1"}}  
https://community.cisco.com/t5/audio-and-video-endpoints/cant-get-users-voicemail/td-p/3602584  