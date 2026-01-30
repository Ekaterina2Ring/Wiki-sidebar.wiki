Salesforce Documentation: https://help.salesforce.com/s/articleView?id=sf.remoteaccess_authenticate.htm&type=5

# Client Credentials Flow
Basic flow pro server-server communication.

https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_client_credentials_flow.htm&type=5

- Navigate to `App Manager`
- Click `New Connected App`
- Create the app
  [[/.attachments/image-ccf5ee74-ca93-4404-a88b-0ec2112d5e7c.png|image.png]]
- Click `Manage Consumer Details`
  - Client Id = Consumer Key
  - Client Secret = Consumer Secret
- Navigate to `Manage Connected Apps`
- Set user for `Client Credentials Flow`

Note: Toto flow nema refresh token a Token request nevraci expiration time. Expiration time by mel byt configurovatelny pomoci Manage Connected Apps => Edit => Session Policies => Timeout Value.

Token Request:

[[/.attachments/image-a13c7396-1b0e-4701-ac66-d319f4e92299.png|image.png]]

# JWT Bearer Flow
Toto je preferable oproti Client Credentials Flow, ale vyzaduje certificates.

https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_jwt_flow.htm&type=5

https://www.apexhours.com/salesforce-oauth-2-0-jwt-bearer-flow/