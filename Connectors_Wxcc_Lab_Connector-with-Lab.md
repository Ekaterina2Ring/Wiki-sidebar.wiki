[[_TOC_]]

# Architektura
[[/.attachments/WxCCDiagram-a39a5ceb-2c01-4862-a0b6-6bd3f426827a.png|WxCCDiagram.png]]

# Installation
## Webhooks Listener
Install [WxCC WHL](/DW-Connectors-\(NEW\)/Wxcc/Documentation/Installation-Guide/Webhooks-Listener-Installation) and save generated **Secret**  
Example:
[[/.attachments/obrazek-15d89de1-f330-484c-a113-c2597502c1ac.png|obrazek.png]]

## NGROK
Ngrok exposes local servers behind NATs and firewalls to the public internet over secure tunnels.  
Install and [setup](/Dev-Guide/Dev-Environment/NGROK).  
Run and save public URL, redirect to Webhooks Listener.  
Example:  
[[/.attachments/obrazek-89667eea-22cd-4f5b-abd6-c894c6269a79.png|obrazek.png]]

## WxCC Connector 2.0
Install standard way

## Settings
### Webex API
[[/.attachments/obrazek-b1a5f05b-830c-4c5a-b914-672f690ac3a3.png|obrazek.png]]
- Api URL - leave the default value
- Organization Id - by customer. For 2Ring: 8866d27c-c6ef-4e1d-8f51-86b4bf30b9a2
- Access Token Url - leave the default value
- Client Id - by customer. 2Ring: C920f4174531e9991d5d8c8f35b396b693033fd9d5705096d55722f5d062e2d48
- Client Secret - by customer. Ask dev or Martin.
- Refresh Token - use [Auth Tool](/DW-Connectors-\(NEW\)/Wxcc/Documentation/Operations-Guide/Auth-Tool) for generate refresh token. Test agent (user credentials) [here](/DW-Connectors-\(NEW\)/Wxcc/Lab).

### Webhooks Notifications
[[/.attachments/obrazek-309afec2-2f4e-4517-bb95-4d3bf2c53a10.png|obrazek.png]]
- Subscription Name - it does not matter, something user friendly.
- Destination URL - URL from NGROK (with slash at the end), example: `https://428c-62-201-22-3.ngrok.io/wxcc_whl/`
- Secret - generated Secret from WxCC WHL

## Verify that everything is working
1. change log level in WxCC WHL and restart IIS (if app running)
[[/.attachments/obrazek-54ad1904-f6b8-42dd-a6dc-26b5cbb78380.png|obrazek.png]]
2. send GET request to WxCC WHL (example: https://dlbplchovad.soitron.as/wxcc_whl)
3. run connector and wait
4. sign-in test agent to Webex CC and change state

### Verify subscription in Subscribtion Manager ([docs](/DW-Connectors-\(NEW\)/Wxcc/Documentation/Operations-Guide/Subscription-Manager-\(Internal-Only\)))
[[/.attachments/obrazek-93015155-5efe-416c-b53a-e0db36144fc7.png|obrazek.png]]

### Verify that notification walk through NGROK
[[/.attachments/obrazek-cdcfbfac-e15e-43ee-98b5-c8a34a94aacd.png|obrazek.png]]

### Check WxCC WHL Logs - something like this:
[[/.attachments/obrazek-4337eb95-1be3-4f64-8c7a-ee95dce8dbcf.png|obrazek.png]]

### Check Connector Grid/KPI
[[/.attachments/obrazek-7e3a8851-1a9d-4d84-bf93-bf6d6614d6c3.png|obrazek.png]]











