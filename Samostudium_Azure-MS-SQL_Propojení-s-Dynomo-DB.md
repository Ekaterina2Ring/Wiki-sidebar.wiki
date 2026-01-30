Pro přístup do Dynamo DB je nutné si vytvořit Access key a Secret access key pro usera. Pro autorizaci v konektoru přes AWS knihovnu je vyžadován i region. 

Note.: Jako bezpečnější alternativu Amazon umožnuje IAM Roles Anywhere, které dovolí non-AWS aplikacím přihlašovat se pomocí X.509 certifikátů a získávat dočasné bezpečné přihlašovací údaje (stejně jako EC2 instance přes role). Aplikace se poté přihlašuje pomocí access key + session token.

## Založení účtu:
https://aws.amazon.com/free

## Create table
https://console.aws.amazon.com/
Do pole Search zadat DynomoDB a poté Create table
[[/.attachments/Dynomo_Create_Table_Queues-8a4be435-8555-4e8a-bd0e-45442c3d0c18.png|Dynomo_Create_Table_Queues.png]]
## Create User
Pro přístup k DynamoDB z aplikace je potřeba vytořit IAM uživatele a vytvořit jeho Access Key ID a Secret Access Key.
https://console.aws.amazon.com/iam/
Users->Create user
[[/.attachments/Dynomo_Create_User_name-d72510d0-635e-4760-af20-1a0ccbd827fd.png|Dynomo_Create_User_name.png]]
Set permisson: Attach policies directly -> AmazonDynamoDBFullAccess
[[/.attachments/Dynomo_Create_User_permission-616fc9da-c916-4909-a2e3-15f2b58df300.png|Dynomo_Create_User_permission.png]]
[[/.attachments/Dynomo_Create_User-3c2b28f3-2cdd-42ae-a5c5-db5741950b40.png|Dynomo_Create_User.png]]
## Create access key
[[/.attachments/Dynomo_Create_User_Access_key-429f04c2-6ff4-48b7-b6ee-7662c3b04d2f.png|Dynomo_Create_User_Access_key.png]]
Aby mohl konekter běžet jako windows service případně v Azure "Application running outside AWS"
[[/.attachments/Dynomo_Create_User_Access_key_Create-43dd8a44-d84d-474c-a9ac-d4e2c789c464.png|Dynomo_Create_User_Access_key_Create.png]]
[[/.attachments/Dynomo_Create_User_Access_key_Secret-b4d0261c-96ce-4397-a992-fbb257c84119.png|Dynomo_Create_User_Access_key_Secret.png]]

**Note**: Region pro konektor:
[[/.attachments/Dynomo_Region-f4dd4f30-1f48-4230-ad93-fcc90d201309.png|Dynomo_Region.png]]
Jinak se konektor připojí, ale nenajde žádné tabulky