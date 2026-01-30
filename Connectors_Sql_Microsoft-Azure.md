This describes Azure setup for the connector depending on the authentication type. There are some other authentication types available, but they are either interactive or require the application (connector) to be hosted in Azure and as such are not supported and not talked about here. This is not a guide for customers on how to set up their environment, that is up to them to figure out. This is for development purposes only. The connector does not care about how the setup is done, it just needs "credentials" with read access to a SQL database hosted in Azure.

Also all of this setup can be done using Azure CLI. For commands ask ChatGPT.

# Connector Settings
Connector setting requirements by database and authentication type. You always need Server, Server Port and Database.

- Azure PostgreSQL
  - Active Directory Integrated => Not a valid option
  - Active Directory Password
    - User - User principal name
    - Password
    - Client ID - Application (Client) ID
    - Tenant ID
  - Active Directory Service Principal
    - User - Application display name
    - Client ID / Certificate - Application (Client) ID / Base64 encoded PFX
    - Client Secret / Certificate Password
    - Tenant ID
  - SQL Authentication
    - User
    - Password
- Azure SQL
  - Active Directory Integrated
  - Active Directory Password
    - User - User principal name
    - Password
  - Active Directory Service Principal
    - Client ID / Certificate - Application (Client) ID / Base64 encoded PFX
    - Client Secret / Certificate Password
    - Tenant ID
  - SQL Authentication
    - User
    - Password

# Create Azure Account
Google it, I believe in you 🙏

# Azure SQL
## Create Azure SQL Database
This is needed for all authentication types and the only thing needed for SQL Authentication.

1. Navigate to Azure Portal
1. Navigate to SQL Databases
1. Click `Create`
   - Apply all available discounts
   - Select appropriate `Subscription`
   - Select appropriate `Resource Group` (create one if needed)
   - Enter `Database name`
   - Select appropriate `Server` (create one if needed)
   - Select `Public endpoint` for `Connectivity method`
   - Select `Add current client IP address`
   - Select `Sample` for `Use existing data` (if needed)
1. Click `Create`
1. Congratulations you now have Azure SQL Database

You can test the connection using the SQL Server admin login with Microsoft SQL Server Management Studio. If that doesn't work, whitelist your IP.

`Server=tcp:devsql-bonparii.database.windows.net,1433;Initial Catalog=devsql;User ID=sqladmin;Password=JirikJeNejlepsi;Authentication=Active Directory Password;`

[[/.attachments/image-38b2f871-d641-4073-9e5d-33a95eaa8af3.png|image.png]]

## Enable Entra (Azure AD) Integration
This is needed for all authentication types except SQL Authentication.

1. Navigate to Azure Portal
1. Navigate to SQL Servers
1. Open your SQL Server
1. Navigate to `Settings` => `Microsoft Entra ID`
1. Click `Set admin`
1. Select your current account and set it as admin (hopefully it will have the Global Administrator role)

[[/.attachments/image-b35080b0-a9ea-4d1e-abcf-02d684be7165.png|image.png]]

Once this is done the SQL can authenticate users against Entra and you can start creating database users.

## Authentication Type - Active Directory Integrated
This is not really testable as it requires on-prem AD to be joined with Entra. The setup on Azure side should be the same as for Active Directory Password (except the hybrid AD setup) and if everything is configured correctly and the application is running under an account Entra can authenticate and there is a matching database user, the connection string below should work.

`Server=tcp:devsql-bonparii.database.windows.net,1433;Initial Catalog=devsql;Authentication=Active Directory Integrated;`

## Authentication Type - Active Directory Password
For this authentication type we need an Entra user with a matching database user.

Create new Entra user:
1. Navigate to Azure Portal
1. Navigate to Microsoft Entra ID
1. Navigate to `Manage` => `Users`
1. Click `New user` => `Create new user`
1. Fill out the details and create
1. Login with the user to Azure to verify everything is working

[[/.attachments/image-a92f2b02-a0f0-4fb1-957d-40a6c299dcb2.png|image.png]]

Create new database user:
1. Navigate to Azure Portal
1. Navigate to SQL Databases
1. Open your SQL Database
1. Navigate to `Query editor (preview)`
1. Login as the Entra admin
1. Run the following query (replace the placeholder for UPN)
   ```sql
   CREATE USER [<USER_PRINCIPAL_NAME>] FROM EXTERNAL PROVIDER;
   ALTER ROLE db_datareader ADD MEMBER [<USER_PRINCIPAL_NAME>];
   ```

You can test the connection using the Entra user login with Microsoft SQL Server Management Studio.
`Server=tcp:devsql-bonparii.database.windows.net,1433;Initial Catalog=devsql;User ID=devsql@bonparii1337gmail.onmicrosoft.com;Password=JirikJeNejlepsi;Authentication=Active Directory Password;`

## Authentication Type - Active Directory Service Principal
For this authentication type we need an Entra application with either a client secret or a certificate.

Create new Entra application:
1. Navigate to Azure Portal
1. Navigate to Microsoft Entra ID
1. Navigate to `Manage` => `App registrations`
1. Click `New registration`
1. Fill out the name
1. Click `Register`
1. Click `Add a certificate or secret` next to `Credentials`
   - Client Secret
     1. Click `New client secret` under `Client secrets`
     1. Fill out the description
     1. Click `Add`
     1. Congratulations you now have a client secret (it's the `Value` not the `Secret ID`)
   - Certificate
     1. Click `Upload certificate` under `Certificate`
     1. Select a certificate (can be any certificate you want, but the connector requires the same certificate with the private key exported as well - PFX)
     1. Click `Add`
     1. Congratulations you now have a certificate

[[/.attachments/image-47f588f5-f063-437e-af38-b88d5d2b5a99.png|image.png]]

Create new database user:
1. Navigate to Azure Portal
1. Navigate to SQL Databases
1. Open your SQL Database
1. Navigate to `Query editor (preview)`
1. Login as the Entra admin
1. Run the following query (replace the placeholder for `Display name` of the application)
   ```sql
   CREATE USER [<APPLICATION_DISPLAY_NAME>] FROM EXTERNAL PROVIDER;
   ALTER ROLE db_datareader ADD MEMBER [<APPLICATION_DISPLAY_NAME>];
   ```
   If you wanna be fancy you can use a custom name and specify the `Object ID` of the application (the Enterprise application, not App registration)
   ```sql
   CREATE USER [<FANCY_CUSTOM_NAME>] FROM EXTERNAL PROVIDER WITH OBJECT_ID = '<APPLICATION_OBJECT_ID>';
   ALTER ROLE db_datareader ADD MEMBER [<FANCY_CUSTOM_NAME>];
   ```

You can test the connection using the Entra application Application (Client) ID and client secret with Microsoft SQL Server Management Studio.
`Server=tcp:devsql-bonparii.database.windows.net,1433;Initial Catalog=devsql;User ID=4aaef6e7-5604-4742-87f2-d7556fb47ed5;Password=himitsu;Authentication=Active Directory Service Principal;`

The above should work if the Microsoft SQL Server Management Studio supports this authentication type. If not, you can try testing from code or using the connector. Though keep in mind that the connection string used by the connector will not contain `User ID`, `Password` nor `Authentication` as it manually requests access token using the Client ID, Client Secret (or Certificate) and the Tenant ID, which is then set on the connection. This is exactly what would the SQL provider do given the connection string above, but in a slightly better and more secure way. The SQL provider doesn't require Tenant ID in the connection string, because it does a global search using the Application (Client) ID, which is why it is considered 'worse' and not recommended as it can fail in multi-tenant environments.

If you wanna use a certificate instead of the client secret, you will have to either test it from code or using the connector. The connector requires the certificate to be a Base-64 encoded PFX (you will also need a password for the certificate to get to the private key).

Create Base-64 encoded PFX using PowerShell:
```powershell
$bytes  = [IO.File]::ReadAllBytes("C:\certificate.pfx")
$b64    = [Convert]::ToBase64String($bytes)
$b64 | Set-Content -NoNewline "C:\certificate.pfx.base64.txt"
```

## Azure Key Vault
It is a password manager, therefore it is not really needed for anything, but theoretically it could be used to retrieve sensitive information that cannot be for some reason put into connector settings, though that would probably require some code changes.

Create Key Vault:
1. Navigate to Azure Portal
1. Navigate to Key Vaults
1. Click `Create`
   - Select appropriate `Subscription`
   - Select appropriate `Resource Group` (create one if needed)
   - Enter `Key vault name`
   - Select appropriate `Region`
   - Select appropriate `Pricing tier`
1. Click `Review + create`
1. Click `Create`

[[/.attachments/image-c324608f-18ad-4a68-b625-8ee268d65738.png|image.png]]

Create Secrets:
1. Navigate to Azure Portal
1. Navigate to Key Vaults
1. Open your Key Vault
1. Navigate to `Objects` => `Secrets`
1. Click `Generate/Import`
1. Fill out the details and click `Create`

You might get an error when trying to create a secret. If that happens add your current user as `Key Vault Administrator` (see Assign Access Permissions below).

Assign Access Permissions:
1. Navigate to Azure Portal
1. Navigate to Key Vaults
1. Open your Key Vault
1. Navigate to `Access control (IAM)`
1. Click `Add` => `Add role assignment`
   - Role
     - Select `Key Vault Secrets User`
   - Members
     - Select `User, group, or service principal`
     - Click `Select members`
     - Select all the desired members
     - Click `Select`
     - Click `Review + assign` twice

If you want to add permissions to an application like the one created for Service Principal authentication, which is needed for the example code below to work (and probably the connector if it will have Key Vault support), you might need to search for it using the Object ID of the application, which can be found in Entra under `Enterprise applications` (do not confuse it with `App registrations`, the Object ID is different).

Example:
It is missing using statements, but setting the values and calling the `GetSecret` method will retrieve a secret from the vault.
```csharp
public sealed class AzureConfiguration
{
  public string Certificate { get; init; }
  public string CertificatePassword { get; init; }
  public string ClientId { get; init; }
  public string ClientSecret { get; init; }
  public Uri KeyVaultUri { get; init; }
  public string TenantId { get; init; }

  public TokenCredential GetTokenCredential()
  {
    if (String.IsNullOrEmpty(Certificate) is false && String.IsNullOrEmpty(CertificatePassword) is false)
    {
      X509Certificate2 certificate = new(Convert.FromBase64String(Certificate), CertificatePassword, X509KeyStorageFlags.EphemeralKeySet);
      return new ClientCertificateCredential(TenantId, ClientId, certificate);
    }

    return new ClientSecretCredential(TenantId, ClientId, ClientSecret);
  }

  public async Task<string> GetSecret(string secretName, CancellationToken cancellationToken = default)
  {
    TokenCredential credential = GetTokenCredential();
    SecretClient client = new(KeyVaultUri, credential);

    KeyVaultSecret secret = await client.GetSecretAsync(secretName, cancellationToken: cancellationToken);

    return secret.Value;
  }
}
```

# Azure PostgreSQL
If you have done Azure SQL setup, you can reuse the same application and the same Entra users. You do not have to create new ones, just database users in PostgreSQL.

## Create Azure PostgreSQL Database
This is needed for all authentication types.

1. Navigate to Azure Portal
1. Navigate to Azure Database for PostgreSQL flexible servers
1. Click `Create`
   - Select appropriate `Subscription`
   - Select appropriate `Resource Group` (create one if needed)
   - Enter `Server name`
   - Select appropriate `Region`
   - Select appropriate `PostgreSQL version`
   - Select `Development` for `Workload type`
   - Configure `Compute + storage` to minimum possible specs
   - Select `PostgreSQL and Microsoft Entra authentication` for `Authentication method`
   - Select `Microsoft Entra administrator`
   - Enter Administrator login details
1. Click `Next: Networking`
   - Select `Public access` for `Connectivity method`
   - Click `Add current client IP address`
   - Click `Review + create`
1. Click `Create`
1. Congratulations you now have Azure PostgreSQL Database

[[/.attachments/image-d8ade303-a822-4514-92f7-971b1aa20d5d.png|image.png]]

You can test the connection using w/e can connect to a PostgreSQL server using the administrator login. If that doesn't work, whitelist your IP.

## Authentication Type - Active Directory Password
For this authentication type we need an Entra application with allowed public client flows and an Entra user with matching database user.

Create new Entra application:
1. Check the steps for SQL Server (stop after `Register`)
1. Navigate to `Manage` => `Authentication (Preview)` => `Settings`
1. Enable `Allow public client flows`
1. Click `Save`

Create new Entra user:
1. Check the steps for SQL Server

Force-grant consent:
1. Navigate to Azure Portal
1. Navigate to Microsoft Entra ID
1. Navigate to `Manage` => `App registrations`
1. Open the application
1. Navigate to `API Permissions` => `Add permission`
1. Select `Azure OSSRDBMS Database`
1. Click `Delegated Permissions`
1. Check `user_impersonation`
1. Click `Add permissions`
1. Click `Grant admin consent for Default Directory`

Create new database user:
1. Navigate to Azure Portal
1. Open Azure CLI (Bash version)
1. Set variables
   ```
   export PGHOST=devsql-bonparii.postgres.database.azure.com
   export PGUSER=bonparii1337_gmail.com#EXT#@bonparii1337gmail.onmicrosoft.com
   export PGPORT=5432
   export PGDATABASE=postgres
   export PGPASSWORD="$(az account get-access-token --resource https://ossrdbms-aad.database.windows.net --query accessToken --output tsv)" 
   ```
1. Connect
   ```
   psql
   ```
1. Create user
   ```
   select * from pg_catalog.pgaadauth_create_principal('<USER_PRINCIPAL_NAME>', false, false);
   ```

You can test the connection using... the connector I guess?

## Authentication Type - Active Directory Service Principal
For this authentication type we need an Entra application with either a client secret or a certificate.

Create new Entra application:
1. Check the steps for SQL Server

Create new database user:
1. Navigate to Azure Portal
1. Open Azure CLI (Bash version)
1. Set variables
   ```
   export PGHOST=devsql-bonparii.postgres.database.azure.com
   export PGUSER=bonparii1337_gmail.com#EXT#@bonparii1337gmail.onmicrosoft.com
   export PGPORT=5432
   export PGDATABASE=postgres
   export PGPASSWORD="$(az account get-access-token --resource https://ossrdbms-aad.database.windows.net --query accessToken --output tsv)" 
   ```
1. Connect
   ```
   psql
   ```
1. Create user
   ```
   select * from pg_catalog.pgaadauth_create_principal('<APPLICATION_DISPLAY_NAME>', false, false);
   ```

You can test the connection using... the connector I guess?