## Connector Settings

### OAuth Custom grant type
To be able to use custom OAuth url-encoded body, set up the settings as below:

| Setting name | Required | Example |
|--|--|--|
| Api Url  | Yes | https://abracadabra.com/ |
| Authentication Type  | Yes | OAuth2 |
| OAuth2 Grant Type | Yes| Custom |
| Token Url | Yes | https://abracadabra.com/login/token |
| Username / Client ID | Yes | some-pretty-id-1234 |
| Password / Client Secret | Yes | some-pretty-pwd-1234 |
| Access Key Id | No | Leave **empty** |
| Access Key Secret | No | Leave **empty** |
| AccessTokenResponse | Yes | Choose any type you need, e.g. Expires In |
| OAuth2CustomBody | Yes | {"client_id":"{\$API_USERNAME}","client_secret":"{$API_PASSWORD}","scope":"https://graph.microsoft.com/.default","grant_type":"client_credentials"} |

> Note: placeholders `{$API_USERNAME}` and `{$API_PASSWORD}` are only available in the connector settings. You can't use them in the grid's metadata.


## Register in Microsoft 365 Developer Program 

To start using it, you need to Register in Microsoft 365 Developer Program and reqister your app:

1. Go to https://developer.microsoft.com/en-us/microsoft-365/dev-program, and follow join steps untill you'll see the page as:
[[/.attachments/image-84a68f86-0d10-418f-9a3e-cfdf775d21da.png|image.png]]
2. Go to [Azure Portal](https://portal.azure.com/) and fill in your sandbox data: generated Administrator email in a format `yourname@<tenant>.onmicrosoft.com` and the password, that you submited before for the sandbox.
3. In Azure Portal, in the search bar, find the Azure Active Directory (Microsoft Entra ID). Open it. 
4. In the left menu choose Manage tab -> App registrations
[[/.attachments/image-b655b0a6-0d3e-4c61-8276-49888beb18bb.png|image.png]]
5. Click register new app. 
 5.1. Enter Any name, e.g. `2RingTestApp`
 5.2. Leave `Supported account types` by default (Accounts in this organizational directory only)
 5.3. Clik register 
[[/.attachments/image-c8e47512-2f73-40a9-a7d2-caaf4fd08f49.png|image.png]]

6. Inside the app, in the left menu choose Authentication (Preview) tab -> Settings -> Enable `Allow public client flows`.
> Note: To save changes, switch to old version. This will enble "Save" btn.

7. Add app permissions: `API permissions` → `Add a permission` → `Microsoft Graph` → `Application permissions`.
 7.1. User.Read.All
8. Click `Grant admin consent`
9. Add Client Secret to your app. In the left menu find `Certificates & secrets` -> tab `Client secrets` -> `New client secret`. 
 9.1. Enter eny convinient name, e.g. `Secret`.
 9.2. Copy secret value for oauth (not ID).

10. The login will look like:
[[/.attachments/image-553b00c5-fd9d-4124-b0f3-b87ab56dadde.png|image.png]]

Endpoint: https://login.microsoftonline.com/<tenant_id_from_app>/oauth2/v2.0/token
x-www-form-urlencoded Body:
client_id: <client_id_from_app>
client_secret: <client_secret_from_certificates>
**scope: "https://graph.microsoft.com/.default"**
grant_type: "client_credentials"

Where to get Client ID & Tenant ID:
1. V Entra ID open your app, overview tab, and you'll see:
<img alt="image" src="https://github.com/user-attachments/assets/983273e8-1cfc-42e7-8a1a-d7b99f08de78" />

