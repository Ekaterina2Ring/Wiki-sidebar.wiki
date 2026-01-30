# Notice
OAuth 2.0 lets users access instance resources through external clients by obtaining a token rather than by entering login credentials with each resource request.

https://docs.servicenow.com/bundle/washingtondc-platform-security/page/administer/security/concept/c_OAuthApplications.html

# OAuth grant types

**Authorization code**: not supported in DW connector
**Resource owner password** credentials: not supported in DW connector
Supported by DW connectro:
**Client credentials**: The consumer of the resource uses the client ID and client secret that is already configured in the application registry.

# Missing OAuth Application User in form
https://docs.servicenow.com/bundle/washingtondc-platform-security/page/integrate/authentication/task/add-oauth-application-user.html

# Sever Error (Unauthorized response)
https://docs.servicenow.com/bundle/washingtondc-platform-security/page/integrate/authentication/task/create-cc-sys-prop.html
----

# Docs

## 1.1. Installation Prerequisites
Before proceeding with the installation, all the prerequisites below have to be installed on the server:
- 2Ring DW 9.1.x (see DW Deployment Guide)
- ServiceNow API Access

### 1.1.1 ServiceNow API Access
The connector retrieves data using ServiceNow Rest API. All requests are made using basic authentication or OAuth 2.0 Client credentials grant type. The ServiceNow API access, that will be used to make these requests, must have the appropriate access roles.

#### 1.1.1.1 Set up OAuth
Make sure the OAuth plugin is active and the OAuth activation property is set to true.

Create an OAuth application endpoint for external client applications to access the ServiceNow instance.
1. Navigate to **All** > **System OAuth** > **Application Registry** and then click **New**.
2. On the interceptor page, click **Create an OAuth API endpoint for external clients** and then fill in the form.
3. Copy **Client ID** and **Client Secret** somewhere safe

Example:
[[/.attachments/image-a03b4096-1823-4b64-9458-29b220222058.png|image.png]]

NOTE: For more information about APIs, please see the ServiceNow documentation. (link: https://docs.servicenow.com/bundle/washingtondc-platform-security/page/administer/security/task/t_SettingUpOAuth.html)

#### 1.1.1.2 Access permissions
Sem dat existujici body a vyhodit z nich ty pocatecni cisla (uz je to moc urovni)

Scorecards API 
Aggregate API
Table API


# Yokohama release
https://www.servicenow.com/docs/bundle/yokohama-platform-security/page/administer/security/concept/c_OAuthApplications.html
## Create OAuth2 Application
[[/.attachments/snow_create_OAuth2-b87c43b8-02e5-43af-80e5-75bf1e9e1bd1.png|snow_create_OAuth2.png]]
## Get Token
In Postman choose OAuth 2.0. 

- Token Name	- SNOW_OAuth 2.0
- Grant Type	- Authorization Code
- Callback URL	- https://oauth.pstman.io/v1/browser-callback
- Auth URL	- https://<your-instance>.service-now.com/oauth_auth.do
- Access Token URL	- https://<your-instance>.service-now.com/oauth_token.do
- Client ID	- 12ca5e... (from OAuth Application)
- Client Secret	- (from OAuth Application)
- Scope	(keep Empty)
- State - (whatever)
[[/.attachments/snow_OAuth2-f9ca4290-cc24-499b-9c84-53d95ca0afde.png|snow_OAuth2.png]]
Use SNOW developer instance credentials to Log In and Allow connect. 
[[/.attachments/snow_allow-6d711aad-cd91-4ed4-bfcd-1c635d92d38a.png|snow_allow.png]]

