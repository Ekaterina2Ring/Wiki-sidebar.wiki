Azure PostgreSQL funguje s SQL Authorizací a AAD (Managed Identity, Service Provider). Vytvoří se uživatel pro identitu a po při připojení se token předá jako password. 
https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-connect-with-managed-identity
https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-azure-ad-authentication

Alternativně je možné přistupovat přes Azure Key Vault (MS služba pro šifrování klíčů), kde je uložený uživatelský username/password. V Azure Key Vault je poté skrze role možné spravovat, který uživatel získá přístup k uloženým username/password. 

Obecný postup je pak takový, že se vytvoří Azure aplikace, které se dá role a s přístupem do Key Vault. 
Konektor se připojí k DB přes URL Azure PostgreSQL, credentials (tenant ID, client ID, client Secret) aplikace a zakryprovaný SQL Auth (postgress-username/postgress-password uložené v Azure Key Vault). Po ověření vůči Azure AD (zkontroluje roli) si vyčte usernameSecret/passwordSecret, kde "value" hodnota odpovídá uživatelskému username/password).

## Create Postgres SQL v azure
https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/quickstart-create-server?tabs=portal-create-flexible%2Cportal-get-connection%2Cportal-delete-resources

### Add IP address to access
"Networking" -> Public access: ✅ Enabled -> Add client IP address: "your IP"

Po vytvoření serveru se vytvoří i DB (pro spojení je možné využít tu, bez nutnosti vytvářet novou)

## Save username/password in Key Vault
https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-portal

**Note**: Hesla a uživatelské přihlašovací údaje by neměly být uschovány přímo v kódu nebo konfiguračních souborech. Místo toho MS doporučuje v produkčním prostředí používat Managed Identity a bezpečné služby jako je Azure Key Vault.
https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/secure-authentication#user-authentication

[[/.attachments/Postgre_Create_KeyVault-efb4edcf-a45b-40b5-b8bb-714dff6afdf6.png|Postgre_Create_KeyVault.png]]
## Add my-sql-app (Service Principal) to Key Vault as "Secrets User"
https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/1431/Propojen%C3%AD-s-Azure-SQL?anchor=vytvo%C5%99it-sp-v-azure

Aby se konektor mohl připojit k Postgress DB přes my-sql-app, potřebuje my-sql-app přidat roli Key Vault Secret User, díky které získá přístup k username/passsword v Key Vault
[[/.attachments/image-b5b12d58-cb0c-487e-a588-611677f69263.png|image.png]]
## Create secrets
Uživatelské username/passsword jsou uloženy pod postgress-username/postgress-password
[[/.attachments/Postgre_KeyVault_Add_secrets-7936ff97-81ad-4ed2-9af9-2ddea0ac4a6e.png|Postgre_KeyVault_Add_secrets.png]]

**Note**: Pokud se při zadávání sercrets objeví chyba: "The operation is not allowed by RBAC. If role assignments were recently changed, please wait several minutes for role assignments to become effective." je potřeba nejprve přidat Key Vault roli uživateli, který spravuje přístup.
[[/.attachments/Postgre_KeyVault_Add_role-16f0aa6a-dcb4-4234-bb0e-2ee5dc20bd0c.png|Postgre_KeyVault_Add_role.png]]