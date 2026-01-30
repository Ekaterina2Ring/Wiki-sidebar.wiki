
For the connector to get an access token, a Connected App must be created and configured in Salesforce. The connector supports [Client Credentials](#client-credentials) and [JWT](#jwt) Bearer flows. Depending on the desired flow, the configuration of the Connected App slightly differs.

Note: It is possible to create a single Connected App, that supports both flows.

https://help.salesforce.com/s/articleView?id=sf.remoteaccess_authenticate.htm&type=5

# Client Credentials
https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_client_credentials_flow.htm&type=5

## Salesforce (Connected App)
1. Navigate to `Setup` => `Platform Tools` => `Apps` => `App Manager`
1. Click `New Connected App` (in the top right)
1. Configure the application
   - Basic Information
     - Fill out `Connected App Name`
     - Fill out `API Name`
     - Fill out `Contact Email`
   - API (Enable OAuth Settings)
     - Check `Enable OAuth Settings`
     - Fill out `Callback URL` = `https://login.salesforce.com/services/oauth2/success`
     - Fill out `Selected OAuth Scopes`:
       - `Manage user data via APIs (api)`
     - Check `Enable Client Credentials Flow`

    Note: You should be able to uncheck rest of the checkboxes, only things explicitly mentioned above are needed.

    Example:
    [[/.attachments/image-5ad4c3be-dbbd-45d9-915c-7ee9deb6db36.png|image.png]]

1. Click `Save`
1. Click `Continue`
1. Click `Manage Consumer Secrets` under `API (Enable OAuth Settings)`
1. Click `Open` (if prompted)
1. Enter verification code (if prompted)
1. Copy `Consumer Key` and `Consumer Secret` somewhere safe
1. Click `Manage` (in the previous tab)
1. Click `Edit Policies`
1. Configure the application policies
   - Session Policies
     - Set `Timeout Value` (determines access token expiration)
   - Client Credentials Flow
     - Set `Run As` (this User has to have the necessary permissions)

   Example:
   [[/.attachments/image-19941552-b9a9-4146-9498-569afe25912f.png|image.png]]

1. Click `Save`

## Request (Manual)
1. Create a new POST request in a client of your choice
   - URL = `{Salesforce Instance Url}/services/oauth2/token`
   - Query
     - `grant_type` = `client_credentials`
     - `client_id` = `{Consumer Key}` (this is from step \#9 of the Connected App configuration above)
     - `client_secret` = `{Consumer Secret}` (this is from step \#9 of the Connected App configuration above)
1. Send the request

Example:
[[/.attachments/image-1e2177bd-baf0-42af-b9f3-21569f1a0801.png|image.png]]

---

# JWT
https://www.apexhours.com/salesforce-oauth-2-0-jwt-bearer-flow/ 

## Certificate
JWT Bearer Flow requires a certificate for the Connected App. If you do not already have one, you can create one by following [OpenSSL Certificate](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/902/OpenSSL?anchor=certificate).

## Salesforce (Connected App)
1. Navigate to `Setup` => `Platform Tools` => `Apps` => `App Manager`
1. Click `New Connected App` (in the top right)
1. Configure the application
   - Basic Information
     - Fill out `Connected App Name`
     - Fill out `API Name`
     - Fill out `Contact Email`
   - API (Enable OAuth Settings)
     - Check `Enable OAuth Settings`
     - Fill out `Callback URL` = `https://login.salesforce.com/services/oauth2/success`
     - Check `Use digital signatures`
     - Click `Browse...` and select a certificate (.crt)
     - Fill out `Selected OAuth Scopes`:
       - `Manage user data via APIs (api)`
       - `Perform requests at any time (refresh_token, offline_access)`

     Note: You should be able to uncheck rest of the checkboxes, only things explicitly mentioned above are needed.

     Example:
     [[/.attachments/image-c89983f7-dd14-4158-9653-e2c943171787.png|image.png]]

1. Click `Save`
1. Click `Continue`
1. Click `Manage Consumer Secrets` under `API (Enable OAuth Settings)`
1. Click `Open` (if prompted)
1. Enter verification code (if prompted)
1. Copy `Consumer Key` and `Consumer Secret` somewhere safe
1. Click `Manage` (in the previous tab)
1. Click `Edit Policies`
1. Configure the application policies
   - OAuth Policies
     - Set `Permitted Users` to `Admin approved users are pre-authorized`
   - Session Policies
     - Set `Timeout Value` ~~(determines access token expiration)~~

   Example:
   [[/.attachments/image-6b92eaaf-787b-494c-a33a-06c58c4b4204.png|image.png]]

1. Click `Save`
1. Click `Manage Profiles` under `Profiles`
1. Select Profiles (Users that have these Profiles will be able to use the Connected App to generate access tokens)

   Example:
   [[/.attachments/image-515fd7e3-039e-411b-b523-9d366c3d4fdf.png|image.png]]
1. Click `Save`

## Request (Manual)
1. Create a JWT
   - Navigate to https://jwt.io/
   - Set the `Header` to:

     ```
     {
       "alg": "RS256",
       "typ": "JWT"
     }
     ```
   - Set the `Payload` to:

     ```
     {
       "iss": "{Consumer Key}",
       "sub": "{Username}",
       "aud": "https://login.salesforce.com/services/oauth2/token",
       "exp": "{Unix timestamp}"
     }
     ```
     - Consumer Key = Consumer Key from step \#9 of the Connected App configuration above
     - Username = Username of the User, that is part of the Profile added in step \#15 of the Connected App configuration above
     - Unix timestamp = [Unix timestamp](https://www.unixtimestamp.com/) in seconds of when the access token will expire
   - Set the `Public Key` in `Verify Signature` to the contents of `server.crt` (see [Certificate](#certificate))
   - Set the `Private Key` in `Verify Signature` to the contents of `server.key` (see [Certificate](#certificate))
   - Save the generated token (in `Encoded`) for later use

   Example:
   [[/.attachments/image-c7c78f6d-6364-43d0-88ce-7bc5ea6ff965.png|image.png]]

1. Create a new POST request in a client of your choice
   - URL = `https://login.salesforce.com/services/oauth2/token`
   - Query
     - `grant_type` = `urn:ietf:params:oauth:grant-type:jwt-bearer`
     - `assertion` = `{JWT}` (this is the generated token from above)
1. Send the request

Example:
[[/.attachments/image-b0ea227a-c86f-47cc-b250-ca2a4adcceb7.png|image.png]]

# OpenSSL


## Installation
- open terminal

run `winget search openssl`
run `winget install -e --id ShiningLight.OpenSSL`

[[/.attachments/image-8328e585-21b3-4947-9974-b21918c2067b.png|image.png]]

- Add openssl to the Path

Go to Environment Variables -> System variables -> Path -> Edit...
[[/.attachments/image-fab2a13d-588d-4152-b224-8fe76f2363fa.png|image.png]]
- Add this if missing

- restart terminal

run `openssl version`

[[/.attachments/image-5af8e34b-6a0e-4357-9fdb-ef3bbc657dc5.png|image.png]]

## Certificate
To create the certificate you need open SSL
- check if you have openssl -> open terminial and run `openssl version`

[[/.attachments/image-faee52c1-057d-4428-8a45-a0fa057272c0.png|image.png]]
- if you dont have opensll -> [Installation](#installation)
- open new terminal
- Generate an RSA private key
run `openssl genrsa -des3 -passout pass:x -out server.pass.key 2048`

- Create a key file from the server.pass.key file
run `openssl rsa -passin pass:x -in server.pass.key -out server.key`

- Request and generate the certificate
run `openssl req -new -key server.key -out server.csr`
note: info at prompts can be empty -> just hit enter

- Generate the SSL certificate
run `openssl x509 -req -sha256 -days 365 -in server.csr -signkey server.key -out server.crt`


[[/.attachments/image-8b7ec3e8-a9b4-4678-8ee5-fff9eb60cbfc.png|image.png]]
Certificate and key should be created in `C:\Users\antonin.dolezal`
