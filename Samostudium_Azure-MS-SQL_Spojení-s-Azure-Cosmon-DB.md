Konektor se přihlašuje pomocí Server, Primary Key, DatabaseName
## Create Cosmos DB
Pozn.: Vytvoření DB přes web GUI končilo chybou, "LocationNotAvailableForResourceType". GUI mi však nedovolilo změnit lokaci, pomohlo až vytvoření DB přes cmd v Azure.
```
az cosmosdb create \
  --name my-cosmos-account-2025 \
  --resource-group 2ring \
  --locations regionName='northeurope' failoverPriority=0 \
  --default-consistency-level "Session" \
  --kind GlobalDocumentDB \
  --enable-free-tier true
```
[[/.attachments/Cosmos_Create-e4759335-b53a-4bc3-ac26-5adfde80ce0c.png|Cosmos_Create.png]]
Entopint by měl vypadat nějak takto: https://my-cosmos-account-2025.documents.azure.com:443/

[[/.attachments/image-7b109f68-11b5-4b07-ac87-f9da8edcf310.png|image.png]]

## Get Primary Key
```
az cosmosdb keys list \
  --name my-cosmos-account-2025 \
  --resource-group 2ring \
  --type keys
```
Ten se uloží do konektor settings
## vytvoření DB

```
az cosmosdb sql database create \
  --account-name my-cosmos-account-2025 \
  --resource-group 2ring \
  --name mydb
```
[[/.attachments/Cosmos_Create_DB-75416594-317a-47f3-8f94-2ad1798235ec.png|Cosmos_Create_DB.png]]

## Vytvoření containeru

```
az cosmosdb sql container create \
  --account-name my-cosmos-account-2025 \
  --resource-group 2ring \
  --database-name mydb \
  --name mycontainer \
  --partition-key-path "/id"
```
[[/.attachments/image-a4837573-3fbf-471f-af46-ab2e125be0de.png|image.png]]
[[/.attachments/Cosmos_Create_Container-9feac8a2-f10d-47aa-a505-a271ef8225da.png|Cosmos_Create_Container.png]]

Note: Pokud se objeví hláška "ServiceUnavailable: Sorry, we are currently experiencing high demand in West Europe region". Je nutné změnit region např. na northeurope
Note2: Tato chyba: "DatabaseAccount my-cosmos-account-2025 is in a failed provisioning state" znamená, že předchozí pokus o vytvoření účtu selhal, ale účet zůstal zablokovaný v nedokončeném stavu. Je třeba nejprve odstranit předešlý Cosmos DB účet.

```
az cosmosdb delete \
  --name my-cosmos-account-2025 \
  --resource-group 2ring \
  --yes
```

[[/.attachments/Cosmos_Create_Error-10a1cdd7-7693-4196-9a78-57ce7715211f.png|Cosmos_Create_Error.png]]

## Azure Active Directory Auth
Autentizace přes AAD pro Cosmos DB, aby se uživatelé/aplikace mohli připojovat bez sdíleného klíče, znamená vytvořit RBAC roli v Cosmos DB a tu přiřadit konkrétní AAD identitě (principalId).

Pozn.:
GUI v menu nenabízí pro Cosmos DB data-plane roli (tedy roli umožňujicí spouštět dotazy nad dokumenty uloženými v databázi, vyčtení obsahu kontejneru) jen Account Reader Role pro přečtení informací o účtu. Je tedy nutné vytvořit vlastní custom roli.

[[/.attachments/DW_Azure_Cosmos_Add_role-98f7f358-2b41-4268-948e-7c15a5adb92b.png|DW_Azure_Cosmos_Add_role.png]]

## Enable Identity
Otevři portál na Cosmos DB účtu → Settings → Identity -> Aktivuj: System-assigned managed identity
[[/.attachments/DW_Azure_Cosmos_Enable_Identity_2-3f150ea7-fc26-44c3-9279-ee018a71f4bb.png|DW_Azure_Cosmos_Enable_Identity_2.png]]

## Nastavení AAD identity (SP) a práva k Cosmos DB
Je nutné vytořit Custom roli pro aplikaci "my-sql-app".

### Úprava ARM/Bicep šablony (azuredeploy-rbac.json) s parametry (parameters.json):
SQL Role: readMetadata, sqlDatabases/containers/items/* (čtení i zápis do dokumentů)

`nano azuredeploy-rbac.json`

```
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "accountName": {
      "type": "string",
      "metadata": {
        "description": "Name of the existing Cosmos DB account"
      }
    },
    "roleDefinitionName": {
      "type": "string",
      "defaultValue": "My Read Write Role",
      "metadata": {
        "description": "Friendly name for the SQL Role Definition"
      }
    },
    "dataActions": {
      "type": "array",
      "defaultValue": [
        "Microsoft.DocumentDB/databaseAccounts/readMetadata",
        "Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/*"
      ],
      "metadata": {
        "description": "Data actions permitted by the Role Definition"
      }
    },
    "principalId": {
      "type": "string",
      "metadata": {
        "description": "Object ID of the AAD identity. Must be a GUID."
      }
    }
  },
  "variables": {
    "roleDefinitionId": "[guid('sql-role-definition-', parameters('principalId'), resourceId('Microsoft.DocumentDB/databaseAccounts', parameters('accountName')))]",
    "roleAssignmentId": "[guid(variables('roleDefinitionId'), parameters('principalId'), resourceId('Microsoft.DocumentDB/databaseAccounts', parameters('accountName')))]"
  },
  "resources": [
    {
      "type": "Microsoft.DocumentDB/databaseAccounts/sqlRoleDefinitions",
      "apiVersion": "2024-11-15",
      "name": "[format('{0}/{1}', parameters('accountName'), variables('roleDefinitionId'))]",
      "properties": {
        "roleName": "[parameters('roleDefinitionName')]",
        "type": "CustomRole",
        "assignableScopes": [
          "[resourceId('Microsoft.DocumentDB/databaseAccounts', parameters('accountName'))]"
        ],
        "permissions": [
          {
            "dataActions": "[parameters('dataActions')]"
          }
        ]
      }
    },
    {
      "type": "Microsoft.DocumentDB/databaseAccounts/sqlRoleAssignments",
      "apiVersion": "2024-11-15",
      "name": "[format('{0}/{1}', parameters('accountName'), variables('roleAssignmentId'))]",
      "properties": {
        "roleDefinitionId": "[resourceId('Microsoft.DocumentDB/databaseAccounts/sqlRoleDefinitions', parameters('accountName'), variables('roleDefinitionId'))]",
        "principalId": "[parameters('principalId')]",
        "scope": "[resourceId('Microsoft.DocumentDB/databaseAccounts', parameters('accountName'))]"
      },
      "dependsOn": [
        "[resourceId('Microsoft.DocumentDB/databaseAccounts/sqlRoleDefinitions', parameters('accountName'), variables('roleDefinitionId'))]"
      ]
    }
  ]
}
```
– ulož: Ctrl + O, Enter, Ctrl + X

`nano parameters.json`

```
{
  "accountName": {
    "value": "my-cosmos-account-2025"
  },
  "principalId": {
    "value": "20478995-dc9a-4822-9020-ec56b9cc258b"
  },
  "roleDefinitionName": {
    "value": "My Read Write Role"
  },
  "dataActions": {
    "value": [
      "Microsoft.DocumentDB/databaseAccounts/readMetadata",
      "Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/*"
    ]
  }
}
```


```
az deployment group create \
  --name cosmos-rbac-setup \
  --resource-group 2ring \
  --template-file azuredeploy-rbac.json \
  --parameters @parameters.json
```

[[/.attachments/DW_Azure_Cosmos_Add_role2-220f1a81-a80b-452b-a16a-d998e67a44ac.png|DW_Azure_Cosmos_Add_role2.png]]