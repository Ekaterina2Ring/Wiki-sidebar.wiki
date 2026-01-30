https://www.apexhours.com/salesforce-oauth-2-0-jwt-bearer-flow/


# 1. Creating private key and X509 certificate
To create the certificate you need open SSL
- check if you have openssl -> open terminial and run `openssl version`

[[/.attachments/image-faee52c1-057d-4428-8a45-a0fa057272c0.png|image.png]]
- if you dont have opensll -> https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/889/SSL-installation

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

# 2. Create JWT Connected App in Salesforce
- Navigate to `App Manager`
- Click `New Connected App`
- Create the app

[[/.attachments/image-8f7502cf-301d-415f-a20d-987a99dc2c31.png|image.png]]

- After you check `Use digital signatures` click `Choose File` and select the certificate you created before (C:\Users\yourname\server.crt)
- Click `Save`
- Click `Manage Consumer Details` -> save these for later use
  - Client Id = Consumer Key
  - Client Secret = Consumer Secret
- Click `Manage`

[[/.attachments/image-cbc1e3b4-78b4-4c99-9df9-52af2d7730fd.png|image.png]]

- Click `Edit Policies`
- Set `Permitted Users` to `Admin approved users are pre-authorized`
- Click `Save`

[[/.attachments/image-0f4e7614-0934-4357-8b67-05fc4d218f92.png|image.png]]

- Click `Manage Profiles`

[[/.attachments/image-3c556c18-25a6-4f10-a6d1-1ad67a0568af.png|image.png]]

- Select user profiles that will have access to this application (e.g. System Administrator)
- Click `Save`

# 3. Create JWT Token
- Go to https://jwt.io/
- Change Algorithm to `RS256`
## Payload

```
{
"iss": "Client Id",
"sub": "Username (user that has profile with access to application)",
"aud": "Login URL",
"exp": "Expiration timestamp"
}
```

## Verify Signature
- Go to `C:\Users\yourname` and open server.crt file in notepad, copy all its content and paste it into first window
- Go to `C:\Users\yourname` and open server.key file in notepad, copy all its content and paste it into second window

[[/.attachments/image-bbb2a8b4-4d47-437d-bc9f-bbe47a290f59.png|image.png]]

# 4. Get access_token using JWT
- Go to Insomnia, Postman etc.
- Method `POST`
- URL `https://login.salesforce.com/services/oauth2/token`
- `Form Url Encoded`
- grant_type: `urn:ietf:params:oauth:grant-type:jwt-bearer`
- assertion: encoded JWT from step 3

[[/.attachments/image-8ef395c6-3c3d-471e-b9eb-86db9043e423.png|image.png]]

# SSL Intallation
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
