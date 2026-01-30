[[_TOC_]]

## Configure channel provider
https://docs.microsoft.com/en-us/dynamics365/customer-service/channel-integration-framework/v2/configure-channel-provider-app-profile-manager
1. Go to the MS Dynamics instace

1. Go to the `Power Apps`
[[/.attachments/obrazek-7c5a9750-829e-459f-9996-ac37df1fa665.png|obrazek.png]]

1. Under the available apps, select the ellipses to the right of `Omnichannel for Customer Service` or `Customer Service workspace` and choose `App profile manager`. Make sure the correct environment is selected.
[[/.attachments/obrazek-d0986d41-2531-4576-84d4-c12d110144f4.png|obrazek.png]]

1. Go to the `App profiles` and create new or choose existing

1. Choose tab `Channels`
[[/.attachments/obrazek-e9ce4ec1-eb41-4c7e-9f5f-577878f6b476.png|obrazek.png]]

1. Create new channel
[[/.attachments/obrazek-46b22e5a-84bf-4a68-bc1a-04226ca50b3a.png|obrazek.png]]

1. Return to the `App profiles` and assign created channel

1. Assign users
[[/.attachments/obrazek-49d8099a-20f0-49cb-926e-158cb8be2c3d.png|obrazek.png]]

## Session template configuration
1. Go to application `Omnichannel Administration`

1. Choose 'Agent Experience' -> 'Sessions'

1. Create `New` (example)
[[/.attachments/obrazek-5c226ffc-82dc-48c1-a384-5aa7fe8fb84a.png|obrazek.png]]

1. Choose 'Agent Experience' -> 'Notifications'

1. Create 'New Notification Template` (example)
[[/.attachments/obrazek-6c676eaa-c05f-4df6-ab04-7ee7e59bb400.png|obrazek.png]]

1. Go to the Channel Configuration and update `Custom Prameters` (change names to cretated above)
```
{
"template": "ditapcz_softPhoneTemplate",
"notificationTemplate": "ditapcz_notification"
}
```
[[/.attachments/obrazek-94631f1a-a394-4d9f-9c13-e7dc4a870c21.png|obrazek.png]]

## Workflow configuration
1. Add to white list
[[/.attachments/obrazek-bcc90847-e553-487e-a2db-ae1574ffbbcb.png|obrazek.png]]

## SoftPhone configuration
1. `public/config.json`
"baseURL": "https://tonda.crm4.dynamics.com/*",
[[/.attachments/obrazek-7849dc87-a859-4fb5-8b23-745eee289724.png|obrazek.png]]

1. `public/index.html`
[[/.attachments/obrazek-cf43803e-3dac-4263-bb33-6b4b5b6edb89.png|obrazek.png]]
## Check SoftPhone
1. Make sure Softphone runs on your https address 

1. Return to the MS Dynamics a choose application `Omnichannel for Customer Service`
[[/.attachments/obrazek-54c3dc90-4ead-4bf8-93d2-8e6d01434147.png|obrazek.png]]
a check if SoftPhone working
[[/.attachments/obrazek-f536a943-6245-4b4e-b6a2-c64bfe8f8fe6.png|obrazek.png]]
