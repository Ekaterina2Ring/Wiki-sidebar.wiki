Pro načítání dat ze zákaznícké Azure SQL, je nejlepší použít AAD Service Principal. Zákazník vytvoří vlastní SQL App v azure a udělí ji práva na databázi, práva a role jsou spravována v Azure, konektor jako windows service nezávisí na konkrétním uživateli a funguje odkudkoliv (lokálně i z cloudu)

# Postup pro vyzkoušení Service Principal (SP)
Nejprve je nutné mít založený účet, vytvořenou DB a povolenou IP
https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account
https://learn.microsoft.com/en-us/azure/azure-sql/database/azure-sql-dotnet-quickstart?view=azuresql&tabs=net-cli%2Cpasswordless%2Cservice-connector%2Cportal

## Vytvořit SP v Azure
Vpravo nahoře klikni na ikonu terminálu
```
az login
az ad sp create-for-rbac --name my-sql-app
```
Výstup by měl vypadat nějak takto:

```
{
  "appId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",       👈 Client ID
  "displayName": "my-sql-app",
  "password": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",    👈 Client Secret
  "tenant": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"       👈 Tenant ID
}
```


Pozn.
Při prvním spuštění požádá o:
výběr prostředí: Bash nebo PowerShell (třeba Bash)
vytvoření úložiště (resource group, storage account) – potvrď

## Přidání Entra admina (service principal) na SQL server
Zjistit object Id pro my-sql-ap
`az ad sp show --id my-sql-app --query objectId --output tsv`
nebo zde:
[[/.attachments/my_sql_app-a97a2f89-90a8-4adb-a719-8b35c1ccbfeb.png|my_sql_app.png]]
potom přiřaď SP jako Entra Admina pro SQL server:

```
az sql server ad-admin create \
  --resource-group <tvůj-resource-group> \
  --server <tvůj-sql-server-name> \
  --display-name my-sql-app \
  --object-id <tvůj-objectId>
```
Tím mu umožníš se autentizovat do SQL Serveru:
[[/.attachments/Azure_SQL_Database_Server_Cmd_Add_Admin-bc7e6337-2c7b-4de2-a182-3c808e1331af.png|Azure_SQL_Database_Server_Cmd_Add_Admin.png]]

az sql server ad-admin create \
  --resource-group 2ring \
  --server azure-server-2025 \
  --display-name ladislav.hochman@seznam.cz \
  --object-id e87d083e-1303-426c-9df7-25f58176cd54


Pozn.
Pro přidání práv na databázi v SSMS, je nutné být admin serveru, tedy stejným postupem jako výše přiřadit i sebe

## Udělit SP oprávnění k databázi (např. db_datareader)
```
CREATE USER [my-sql-app] FROM EXTERNAL PROVIDER;
ALTER ROLE db_datareader ADD MEMBER [my-sql-app];
```

#Další možnosti připojení k Azure:

### Active Directory Integrated
servisa musí běžet pod uzivatelem s přístupem do domeny např. soitron/ladislav.hochman namísto NT Service\2Ring DW_920 Connector - Sql
```
connectionString = $"Server=tcp:{databaseConfiguration.DatabaseServer},{databaseConfiguration.DatabaseServerPort};Initial Catalog={databaseConfiguration.DatabaseName};Persist Security Info=False;User ID={"ladislav.hochman@soitron.com"};MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Authentication=\"Active Directory Integrated\";";
```

### SQL Server authentication
servisa funguje se standarním uživelem NT Service\2Ring DW_920 Connector - Sql
Do settingu v konektoru: (SQL username/password)
```
connectionString = $"Server=tcp:{databaseConfiguration.DatabaseServer},{databaseConfiguration.DatabaseServerPort};Initial Catalog={databaseConfiguration.DatabaseName};Persist Security Info=False;User ID={databaseConfiguration.DatabaseUsername};Password={databaseConfiguration.DatabasePassword};MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30";
```

### Active Directory Password
servisa funguje se standarním uživelem NT Service\2Ring DW_920 Connector - Sql 
Do settingu v konektoru: Entra učet: např. ladislav.hochman@soitron.com a heslo k Entra účtu (ne heslo do SQL))
```
connectionString = $"Server=tcp:{databaseConfiguration.DatabaseServer},{databaseConfiguration.DatabaseServerPort};Initial Catalog={databaseConfiguration.DatabaseName};Persist Security Info=False;User ID={databaseConfiguration.DatabaseUsername};Password={databaseConfiguration.DatabasePassword};MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Authentication=\"Active Directory Password\";";
```

### AAD Managed Identity
Vhodné pokud konektor běží pouze v cloudu např. Azure App Service. Aktivuje se Managed Identity pro službu např. App Service, vytvoří se uživatel v SQL databázi a přes DefaultAzureCredential se získá access token.

### Azure Active Directory - Default
Vhodný pro testovaní a vývoj, ne pro produkci. Používá identitu uživatele, Používá identitu uživatele, pod kterým běží aplikace nebo PowerShell.